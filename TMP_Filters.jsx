import { useEffect, useState } from "react";
import { Box, Button, MenuItem, TextField, Slider, Typography } from "@mui/material";
import axiosInstance from "../api/axiosInstance";

export default function Filters({ onFilterChange }) {
  const [categories, setCategories] = useState([]);
  const [provinces, setProvinces] = useState([]);
  const [filters, setFilters] = useState({
    category: "",
    province: "",
    condition: "",
    priceRange: [0, 1000000],
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const cats = await axiosInstance.get("/categories");
        const prov = await axiosInstance.get("/provinces");
        setCategories(cats.data || []);
        setProvinces(prov.data || []);
      } catch (err) {
        console.error("Error loading filters:", err);
      }
    };
    fetchData();
  }, []);

  const handleChange = (field, value) => {
    setFilters((prev) => {
      const updated = { ...prev, [field]: value };
      onFilterChange(updated);
      return updated;
    });
  };

  const conditionOptions = [
    { label: "الكل", value: "" },
    { label: "جديد", value: "new" },
    { label: "شبه جديد", value: "like_new" },
    { label: "جيد", value: "good" },
    { label: "مقبول", value: "fair" },
    { label: "ضعيف", value: "poor" },
  ];

  return (
    <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2, mb: 3, direction: "rtl" }}>
      <TextField
        select
        label="التصنيف"
        value={filters.category}
        onChange={(e) => handleChange("category", e.target.value)}
        sx={{ minWidth: 150 }}
      >
        <MenuItem value="">بدون تصنيف</MenuItem>
        {categories.map((c) => (
          <MenuItem key={c.categoryId} value={c.categoryId}>
            {c.nameAr || c.name}
          </MenuItem>
        ))}
      </TextField>

      <TextField
        select
        label="المحافظة"
        value={filters.province}
        onChange={(e) => handleChange("province", e.target.value)}
        sx={{ minWidth: 150 }}
      >
        <MenuItem value="">بدون محافظة</MenuItem>
        {provinces.map((p) => (
          <MenuItem key={p.provinceId} value={p.provinceId}>
            {p.nameAr || p.name}
          </MenuItem>
        ))}
      </TextField>

      <Box sx={{ width: 250, px: 2 }}>
        <Typography variant="body2" sx={{ color: "text.primary", mb: 1 }}>
          السعر (د.ع)
        </Typography>
        <Slider
          value={filters.priceRange}
          onChange={(_, newValue) => handleChange("priceRange", newValue)}
          valueLabelDisplay="auto"
          min={0}
          max={2000000}
        />
      </Box>

      {conditionOptions.map((opt) => (
        <Button
          key={opt.value || "all"}
          variant={filters.condition === opt.value ? "contained" : "outlined"}
          color={opt.value === "" ? "error" : "primary"}
          onClick={() => handleChange("condition", opt.value)}
        >
          {opt.label}
        </Button>
      ))}
    </Box>
  );
}


