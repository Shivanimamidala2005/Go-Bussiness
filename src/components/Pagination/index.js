import "./index.css";

const Pagination = (props) => {
  const { page, setPage, total } = props;

  const perPage = 10;
  const pages = Math.ceil(total / perPage);

  const prev = () => {
    if (page > 1) setPage(page - 1);
  };

  const next = () => {
    if (page < pages) setPage(page + 1);
  };

  return (
    <div className="pag">
      <button onClick={prev} disabled={page === 1}>
        Prev
      </button>

      <p>
        {page} / {pages}
      </p>

      <button onClick={next} disabled={page === pages}>
        Next
      </button>
    </div>
  );
};

export default Pagination;
