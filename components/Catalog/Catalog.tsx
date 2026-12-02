"use client";

import { useState, useRef } from "react";
import css from "./Catalog.module.css";
import Container from "../Container/Container";
import CamperList from "../CamperList/CamperList";
import FiltersSidebar from "../FiltersSidebar/FiltersSidebar"; // <-- 1. Импортируем
import { useInfiniteQuery } from "@tanstack/react-query";
import { getCampers } from "@/app/lib/api/api";

export default function Catalog() {
  const [activeFilters, setActiveFilters] = useState<Record<string, string>>(
    {}
  );
  const listContainerRef = useRef<HTMLDivElement>(null);

  const { data, fetchNextPage, hasNextPage, isFetchingNextPage, isLoading } =
    useInfiniteQuery({
      queryKey: ["campers", activeFilters],
      queryFn: ({ pageParam }) => getCampers(pageParam, activeFilters),
      initialPageParam: 1,
      getNextPageParam: lastPage =>
        lastPage.page < lastPage.totalPages ? lastPage.page + 1 : undefined,
    });

  const campers = data?.pages.flatMap(page => page.campers) ?? [];

  return (
    <Container className={css.catalog}>
      {/* 2. Подключаем компонент и передаем функцию обновления стейта */}
      <FiltersSidebar
        onApplyFilters={values => {
          setActiveFilters(values);
          listContainerRef.current?.scrollTo({ top: 0, behavior: "smooth" });
        }}
      />

      {/* Правая колонка со списком */}
      <div ref={listContainerRef} className={css["catalog_camplist--right"]}>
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

// "use client";

// import { Formik, Form, Field } from "formik";
// import css from "./Catalog.module.css";
// import Container from "../Container/Container";
// import Image from "next/image";
// import { CamperListResponse } from "../types/campers";
// import CamperList from "../CamperList/CamperList";
// import { useInfiniteQuery, useQuery } from "@tanstack/react-query";
// import { getCampers, getFilters } from "@/app/lib/api/api";
// import { useState, useRef } from "react";

// interface FilterValues {
//   location: string;
//   camperType: string;
//   engineType: string;
//   transmissionType: string;
//   [key: string]: string; // Разрешает любые динамические ключи
// }

// const initialValues: FilterValues = {
//   location: "",
//   camperType: "",
//   engineType: "",
//   transmissionType: "",
// };

// interface PropsCampers {
//   dataCampers: CamperListResponse;
// }

// // useInfiniteQuery;

// export default function Catalog() {
//   // console.log(dataCampers);

//   const [activeFilters, setActiveFilters] = useState<Record<string, string>>(
//     {}
//   );

//   const listContainerRef = useRef<HTMLDivElement>(null);

//   const handleSubmit = (values: FilterValues) => {
//     // Здесь можно передать values в API-запрос или обновить URL-параметры
//     debugger;
//     setActiveFilters(values);
//     // console.log("Выбранные фильтры:", values);
//   };

//   const handleLoadMore = async () => {
//     await fetchNextPage();

//     // После рендера новых карточек плавно прокручиваем контейнер вниз
//     setTimeout(() => {
//       listContainerRef.current?.scrollBy({
//         top: 600, // Примерно высота 1.5–2 карточек
//         behavior: "smooth",
//       });
//     }, 100);
//   };

//   // 1. Получаем доступные фильтры с бэкенда
//   const { data: filtersData, isLoading: isFiltersLoading } = useQuery({
//     queryKey: ["camper-filters"],
//     queryFn: getFilters,
//   });

//   const { data, fetchNextPage, hasNextPage, isFetchingNextPage, isLoading } =
//     useInfiniteQuery({
//       queryKey: ["campers", activeFilters],
//       queryFn: ({ pageParam }) => getCampers(pageParam, activeFilters),
//       initialPageParam: 1,
//       getNextPageParam: lastPage =>
//         lastPage.page < lastPage.totalPages ? lastPage.page + 1 : undefined,
//     });
//   const campers = data?.pages.flatMap(page => page.campers) ?? [];
//   return (
//     <Container className={css.catalog}>
//       <div className={css["catalog_filter--left"]}>
//         <Formik initialValues={initialValues} onSubmit={handleSubmit}>
//           {({ resetForm }) => (
//             <Form>
//               {/* Location */}
//               <div className={css.catalog_location}>
//                 <label htmlFor="location-input" className={css.location_lable}>
//                   Location
//                 </label>

//                 <div className={css.location_wraper}>
//                   <Image
//                     src="/map.svg"
//                     width={20}
//                     height={20}
//                     alt="map"
//                     className={css.location_icon}
//                   />
//                   <Field
//                     id="location-input"
//                     name="location"
//                     type="text"
//                     className={css.location_input}
//                     placeholder="Kyiv"
//                   />
//                 </div>
//               </div>

//               {/* Filters */}
//               <div className={css.filters_menu}>
//                 <p className={css.filters_title}>Filters</p>
//                 <div className={css["filters_category--compare"]}>
//                   {filtersData &&
//                     Object.entries(filtersData).map(
//                       ([categoryKey, options]) => (
//                         <div key={categoryKey}>
//                           <p className={css.compare_title}>{categoryKey}</p>
//                           <ul className={css.camper_typeList}>
//                             {options.map(optionValue => (
//                               <li
//                                 key={optionValue}
//                                 className={css.camper_type_item}
//                               >
//                                 <label className={css.radio_label}>
//                                   <Field
//                                     type="radio"
//                                     name={categoryKey}
//                                     value={optionValue}
//                                     className={css.radio_input}
//                                   />
//                                   <span>{optionValue}</span>
//                                 </label>
//                               </li>
//                             ))}
//                           </ul>
//                         </div>
//                       )
//                     )}
//                 </div>
//               </div>

//               {/* Кнопки управления */}
//               <div className={css.filter_actions}>
//                 <button type="submit" className={css.search_btn}>
//                   Search
//                 </button>
//                 <button
//                   type="button"
//                   onClick={() => resetForm()}
//                   className={css.clear_btn}
//                 >
//                   ✕ Clear filters
//                 </button>
//               </div>
//             </Form>
//           )}
//         </Formik>
//       </div>

//       <div ref={listContainerRef} className={css["catalog_camplist--right"]}>
//         <CamperList camperlist={campers} />
//         {hasNextPage && (
//           <button
//             type="button"
//             onClick={handleLoadMore}
//             disabled={isFetchingNextPage}
//             className={css.load_more_btn}
//           >
//             {isFetchingNextPage ? "Loading..." : "Load more"}
//           </button>
//         )}
//       </div>
//     </Container>
//   );
// }
