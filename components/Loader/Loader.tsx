import css from "./Loader.module.css";

export default function Loading() {
  return (
    <div className={css.loader}>
      <div className={css.loader_content}>
        <p className={css.loader_title}>Loading tracks...</p>
        <p className={css.loader_text}>
          Please wait while we fetch the best travel trucks for you
        </p>
      </div>
    </div>
  );
}
