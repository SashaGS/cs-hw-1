"use client";

import { Formik, Form, Field } from "formik";
import css from "./Catalog.module.css";
import Container from "../Container/Container";
import Image from "next/image";
import { CamperListResponse } from "../types/campers";
import CamperList from "../CamperList/CamperList";
import { useInfiniteQuery } from "@tanstack/react-query";
import { getCampers } from "@/app/lib/api/api";

interface FilterValues {
  location: string;
  camperType: string;
  engineType: string;
  transmissionType: string;
}

const initialValues: FilterValues = {
  location: "",
  camperType: "",
  engineType: "",
  transmissionType: "",
};

interface PropsCampers {
  dataCampers: CamperListResponse;
}

useInfiniteQuery;

export default function Catalog() {
  // console.log(dataCampers);

  const handleSubmit = (values: FilterValues) => {
    // Здесь можно передать values в API-запрос или обновить URL-параметры
    console.log("Выбранные фильтры:", values);
  };

  const { data, fetchNextPage, hasNextPage, isFetchingNextPage, isLoading } =
    useInfiniteQuery({
      queryKey: ["campers"],
      queryFn: ({ pageParam }) => getCampers(pageParam),
      initialPageParam: 1,
      getNextPageParam: lastPage =>
        lastPage.page < lastPage.totalPages ? lastPage.page + 1 : undefined,
    });
  const campers = data?.pages.flatMap(page => page.campers) ?? [];
  return (
    <Container className={css.catalog}>
      <div className={css["catalog_filter--left"]}>
        <Formik initialValues={initialValues} onSubmit={handleSubmit}>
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
                  {/* Camper form */}
                  <p className={css.compare_title}>Camper form</p>
                  <ul className={css.camper_typeList}>
                    <li className={css.camper_type_item}>
                      <label className={css.radio_label}>
                        <Field
                          type="radio"
                          name="camperType"
                          value="alcove"
                          className={css.radio_input}
                        />
                        <span>Alcove</span>
                      </label>
                    </li>
                    <li className={css.camper_type_item}>
                      <label className={css.radio_label}>
                        <Field
                          type="radio"
                          name="camperType"
                          value="panelVan"
                          className={css.radio_input}
                        />
                        <span>Panel Van</span>
                      </label>
                    </li>
                    <li className={css.camper_type_item}>
                      <label className={css.radio_label}>
                        <Field
                          type="radio"
                          name="camperType"
                          value="integrated"
                          className={css.radio_input}
                        />
                        <span>Integrated</span>
                      </label>
                    </li>
                    <li className={css.camper_type_item}>
                      <label className={css.radio_label}>
                        <Field
                          type="radio"
                          name="camperType"
                          value="semiIntegrated"
                          className={css.radio_input}
                        />
                        <span>Semi Integrated</span>
                      </label>
                    </li>
                  </ul>

                  {/* Engine */}
                  <p className={css.engine_title}>Engine</p>
                  <ul className={css.engine_typelist}>
                    <li className={css.camper_type_item}>
                      <label className={css.radio_label}>
                        <Field
                          type="radio"
                          name="engineType"
                          value="diesel"
                          className={css.radio_input}
                        />
                        <span>Diesel</span>
                      </label>
                    </li>
                    <li className={css.camper_type_item}>
                      <label className={css.radio_label}>
                        <Field
                          type="radio"
                          name="engineType"
                          value="petrol"
                          className={css.radio_input}
                        />
                        <span>Petrol</span>
                      </label>
                    </li>
                    <li className={css.camper_type_item}>
                      <label className={css.radio_label}>
                        <Field
                          type="radio"
                          name="engineType"
                          value="hybrid"
                          className={css.radio_input}
                        />
                        <span>Hybrid</span>
                      </label>
                    </li>
                    <li className={css.camper_type_item}>
                      <label className={css.radio_label}>
                        <Field
                          type="radio"
                          name="engineType"
                          value="electric"
                          className={css.radio_input}
                        />
                        <span>Electric</span>
                      </label>
                    </li>
                  </ul>

                  {/* Transmission */}
                  <p className={css.engine_title}>Transmission</p>
                  <ul className={css.transmission_Typelist}>
                    <li className={css.camper_type_item}>
                      <label className={css.radio_label}>
                        <Field
                          type="radio"
                          name="transmissionType"
                          value="automatic"
                          className={css.radio_input}
                        />
                        <span>Automatic</span>
                      </label>
                    </li>
                    <li className={css.camper_type_item}>
                      <label className={css.radio_label}>
                        <Field
                          type="radio"
                          name="transmissionType"
                          value="manual"
                          className={css.radio_input}
                        />
                        <span>Manual</span>
                      </label>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Кнопки управления */}
              <div className={css.filter_actions}>
                <button type="submit" className={css.search_btn}>
                  Search
                </button>
                <button
                  type="button"
                  onClick={() => resetForm()}
                  className={css.clear_btn}
                >
                  ✕ Clear filters
                </button>
              </div>
            </Form>
          )}
        </Formik>
      </div>

      <div className={css["catalog_camplist--right"]}>
        <CamperList camperlist={campers} />
        {hasNextPage && (
          <button
            type="button"
            onClick={() => fetchNextPage()}
            disabled={isFetchingNextPage}
            className={css.load_more_btn}
          >
            {isFetchingNextPage ? "Loading..." : "Load more"}
          </button>
        )}
      </div>
    </Container>
  );
}
