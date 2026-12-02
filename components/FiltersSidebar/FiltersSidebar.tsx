"use client";

import { Formik, Form, Field } from "formik";
import Image from "next/image";
import { useQuery } from "@tanstack/react-query";
import { getFilters } from "@/app/lib/api/api";
import css from "./FiltersSidebar.module.css";

interface Props {
  // Функция-коллбэк, которую передаст родитель (Catalog)
  onApplyFilters: (values: Record<string, string>) => void;
}

const initialValues: Record<string, string> = {
  location: "",
};

const formatLabel = (str: string) =>
  str
    .split("_")
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

export default function FiltersSidebar({ onApplyFilters }: Props) {
  const { data: filtersData } = useQuery({
    queryKey: ["camper-filters"],
    queryFn: getFilters,
  });

  return (
    <aside className={css["catalog_filter--left"]}>
      <Formik
        initialValues={initialValues}
        onSubmit={values => onApplyFilters(values)} // Передаем значения наверх в Catalog
      >
        {({ resetForm }) => (
          <Form>
            {/* Location */}
            <div className={css.catalog_location}>
              <label htmlFor="location-input" className={css.location_lable}>
                Location
              </label>
              <div className={css.location_wraper}>
                <Image
                  src="/map.svg"
                  width={20}
                  height={20}
                  alt="map"
                  className={css.location_icon}
                />
                <Field
                  id="location-input"
                  name="location"
                  type="text"
                  className={css.location_input}
                  placeholder="Kyiv"
                />
              </div>
            </div>

            {/* Filters */}
            <div className={css.filters_menu}>
              <p className={css.filters_title}>Filters</p>
              <div className={css["filters_category--compare"]}>
                {filtersData &&
                  Object.entries(filtersData).map(([categoryKey, options]) => (
                    <div key={categoryKey}>
                      <p className={css.compare_title}>
                        {formatLabel(categoryKey)}
                      </p>
                      <ul className={css.camper_typeList}>
                        {options.map(optionValue => (
                          <li
                            key={optionValue}
                            className={css.camper_type_item}
                          >
                            <label className={css.radio_label}>
                              <Field
                                type="radio"
                                name={categoryKey}
                                value={optionValue}
                                className={css.radio_input}
                              />
                              <span>{formatLabel(optionValue)}</span>
                            </label>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
              </div>
            </div>

            {/* Кнопки */}
            <div className={css.filter_actions}>
              <button type="submit" className={css.search_btn}>
                Search
              </button>
              <button
                type="button"
                onClick={() => {
                  resetForm({ values: initialValues });
                  onApplyFilters({}); // Сообщаем Catalog, что фильтры сброшены
                }}
                className={css.clear_btn}
              >
                ✕ Clear filters
              </button>
            </div>
          </Form>
        )}
      </Formik>
    </aside>
  );
}
