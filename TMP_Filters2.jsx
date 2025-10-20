import { useEffect, useState } from "react";
import { Box, Button, MenuItem, TextField, Slider, Typography } from "@mui/material";
import axiosInstance from "../api/axiosInstance";
import { t } from "../i18n";

const IRAQ_PROVINCES_FALLBACK = [
  { provinceId: 'p-baghdad', nameAr: 'بغداد' },
  { provinceId: 'p-basra', nameAr: 'البصرة' },
  { provinceId: 'p-ninawa', nameAr: 'نينوى' },
  { provinceId: 'p-erbil', nameAr: 'أربيل' },
  { provinceId: 'p-sulaymaniyah', nameAr: 'السليمانية' },
  { provinceId: 'p-dohuk', nameAr: 'دهوك' },
  { provinceId: 'p-karbala', nameAr: 'كربلاء' },
  { provinceId: 'p-najaf', nameAr: 'النجف' },
  { provinceId: 'p-babil', nameAr: 'بابل' },
  { provinceId: 'p-wasit', nameAr: 'واسط' },
  { provinceId: 'p-dhiqar', nameAr: 'ذي قار' },
  { provinceId: 'p-maysan', nameAr: 'ميسان' },
  { provinceId: 'p-diwaniya', nameAr: 'الديوانية' },
  { provinceId: 'p-kirkuk', nameAr: 'كركوك' },
  { provinceId: 'p-diyala', nameAr: 'ديالى' },
  { provinceId: 'p-anbar', nameAr: 'الأنبار' },
  { provinceId: 'p-salah', nameAr: 'صلاح الدين' },
  { provinceId: 'p-muthanna', nameAr: 'المثنى' },
];

const MAIN_CATEGORIES_FALLBACK = [
  { categoryId: 'c-clothes', nameAr: 'ملابس وإكسسوارات' },
  { categoryId: 'c-furniture', nameAr: 'أثاث وديكور' },
  { categoryId: 'c-electronics', nameAr: 'إلكترونيات' },
  { categoryId: 'c-auto', nameAr: 'قطع غيار وسيارات' },
];

export default function Filters({ onFilterChange }) {
  // Remove category filter from UI as requested; keep provinces & condition
  const [provinces, setProvinces] = useState(IRAQ_PROVINCES_FALLBACK);
  const [filters, setFilters] = useState({
    province: "",
    condition: "",
    priceRange: [1000, 2000000],
  });

  useEffect(() => {
    const load = async () => {
      try {
        const [prov] = await Promise.all([
          axiosInstance.get('/provinces').catch(() => ({ data: null })),
        ]);
        if (Array.isArray(prov.data) && prov.data.length) setProvinces(prov.data);
      } catch (_) {
        // keep fallbacks
      }
    };
    load();
  }, []);

  const handleChange = (field, value) => {
    setFilters((prev) => {
      let v = value;
      if (field === 'priceRange' && Array.isArray(value)) {
        const a = Number(value[0] ?? 1);
        const b = Number(value[1] ?? 2000000);
        v = [Math.min(a, b), Math.max(a, b)];
      }
      const next = { ...prev, [field]: v };
      onFilterChange(next);
      return next;
    });
  };

  const conditionOptions = [
    { label: 'الكل', value: '' },
    { label: 'جديد', value: 'new' },
    { label: 'شبه جديد', value: 'like_new' },
    { label: 'جيد', value: 'good' },
    { label: 'مقبول', value: 'fair' },
    { label: 'ضعيف', value: 'poor' },
  ];

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mb: 3, direction: 'rtl' }}>
      {/* Top row: Provinces (left) + Price (right) */}
      <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr', md: '2fr 1fr' } }}>
        {/* Provinces segmented bar */}
        <Box sx={{
          display: 'flex', flexWrap: 'wrap', gap: 1,
          p: 1, borderRadius: 2,
          background: 'linear-gradient(90deg, #0b1d39 0%, #0f2b66 100%)',
        }}>
          {provinces.map((p) => {
            const selected = String(filters.province) === String(p.provinceId);
            return (
              <Button key={p.provinceId}
                onClick={() => handleChange('province', selected ? '' : p.provinceId)}
                sx={{
                  color: '#fff',
                  backgroundColor: selected ? '#1b4f99' : 'transparent',
                  '&:hover': { backgroundColor: selected ? '#2362bd' : 'rgba(255,255,255,0.12)' },
                }}
              >
                {p.nameAr || p.name}
              </Button>
            );
          })}
        </Box>

        {/* Price slider */}
        <Box sx={{ width: '100%', px: 1, alignSelf: 'stretch', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <Typography variant="body2" sx={{ color: 'text.primary', mb: 1 }}>
            {t('price_label')}
          </Typography>
          <Slider
            value={filters.priceRange}
            onChange={(_, v) => handleChange('priceRange', v)}
            valueLabelDisplay="auto"
            valueLabelFormat={(val) => Number(val).toLocaleString()}
            min={1000}
            max={2000000}
            step={1000}
            disableSwap
          />
        </Box>
      </Box>

      {/* Condition segmented bar */}
      <Box sx={{
        display: 'flex', flexWrap: 'wrap', gap: 1,
        p: 1, borderRadius: 2,
        background: 'linear-gradient(90deg, #0b1d39 0%, #0f2b66 100%)',
      }}>
        {conditionOptions.map((opt) => {
          const selected = String(filters.condition) === String(opt.value);
          return (
            <Button key={opt.value || 'all'}
              onClick={() => handleChange('condition', selected ? '' : opt.value)}
              sx={{
                color: '#fff',
                backgroundColor: selected ? '#1b4f99' : 'transparent',
                '&:hover': { backgroundColor: selected ? '#2362bd' : 'rgba(255,255,255,0.12)' },
              }}
            >
              {opt.label}
            </Button>
          );
        })}
      </Box>
    </Box>
  );
}

