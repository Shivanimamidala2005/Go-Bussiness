import { useEffect, useState } from "react";
import Cookies from "js-cookie";

import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { refUrl } from "../../services/api";
import { useNavigate } from "react-router-dom";
import {
  FaDollarSign,
  FaCreditCard,
  FaLink,
  FaHourglassHalf,
  FaPercentage,
  FaCoins,
  FaUsers,
  FaExchangeAlt,
} from "react-icons/fa";

import "./index.css";

const Dashboard = () => {
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [list, setList] = useState([]);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("desc");
  const [page, setPage] = useState(1);

  useEffect(() => {
    const getData = async () => {
      const token = Cookies.get("jwt_token");

      const url = `${refUrl}?search=${search}&sort=${sort}`;

      try {
        const res = await fetch(url, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const d = await res.json();

        if (res.ok) {
          setData(d.data);
          setList(d.data.referrals || []);
          setPage(1); // reset page when new data comes
        }
      } catch (err) {
        // network or parsing error
        // keep existing state and log for debugging
        // eslint-disable-next-line no-console
        console.error("Failed fetching referrals:", err);
      }
    };

    getData();
  }, [search, sort]);

  const perPage = 10;

  const last = page * perPage;
  const first = last - perPage;

  const cur = list.slice(first, last);

  const pages = Math.max(1, Math.ceil(list.length / perPage));

  const goPrev = () => {
    if (page > 1) setPage(page - 1);
  };

  const goNext = () => {
    if (page < pages) setPage(page + 1);
  };
  const getIcon = (label) => {
    switch (label) {
      case "Total Balance":
        return <FaDollarSign />;

      case "Discount Percentage":
        return <FaCreditCard />;

      case "Total Referral":
        return <FaLink />;

      case "Discount Amount":
        return <FaHourglassHalf />;

      case "Commission Amount":
        return <FaPercentage />;

      case "Total Earning":
        return <FaCoins />;

      case "Commission Discount":
        return <FaUsers />;

      case "Total Bank Transfer":
        return <FaExchangeAlt />;

      default:
        return <FaDollarSign />;
    }
  };

  return (
    <>
      <Navbar />

      <div className="dash">
        <h1 className="ref-heading">Referral Dashboard</h1>
        <p className="ref-para">
          Track your referrals, earnings, and partner activity in one place.
        </p>

        {/* OVERVIEW */}
        <div className="overview-con">
          <h3 className="overview-heading">Overview</h3>
          <div className="cards">
            {data?.metrics?.map((i) => (
              <div className="card" key={i.id}>
                <div className="icon-box">{getIcon(i.label)}</div>
                <h2>{i.value}</h2>
                <p>{i.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* SERVICE SUMMARY */}

        <div className="service-summary-container">
          <h3>Service summary</h3>

          <div className="service-summary-cards">
            <div className="service-card">
              <span>SERVICE</span>
              <h4 class="service-blue">{data?.serviceSummary?.service}</h4>
            </div>

            <div className="service-card">
              <span>YOUR REFERRALS</span>
              <h4>{data?.serviceSummary?.yourReferrals}</h4>
            </div>

            <div className="service-card">
              <span>ACTIVE REFERRALS</span>
              <h4>{data?.serviceSummary?.activeReferrals}</h4>
            </div>

            <div className="service-card">
              <span>TOTAL REF. EARNINGS</span>
              <h4>{data?.serviceSummary?.totalRefEarnings}</h4>
            </div>
          </div>
        </div>

        {/* SHARE */}
        <div className="share-container">
          <h3>Refer friends and earn more</h3>

          <div className="share-row">
            <div className="share-field">
              <label>YOUR REFERRAL LINK</label>

              <div className="input-copy">
                <input readOnly value={data?.referral?.link || ""} />

                <button type="button">Copy</button>
              </div>
            </div>

            <div className="share-field">
              <label>YOUR REFERRAL CODE</label>

              <div className="input-copy">
                <input readOnly value={data?.referral?.code || ""} />

                <button type="button">Copy</button>
              </div>
            </div>
          </div>
        </div>

        {/* SEARCH + SORT */}
        <div className="table-header">
          <h3>All referrals</h3>
          <div class="referral-box">
            <div className="search-box">
              <label>Search</label>

              <input
                type="search"
                placeholder="Name or service..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <div className="sort-box">
              <label>Sort by date</label>

              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="select-ele"
              >
                <option value="desc">Newest first</option>
                <option value="asc">Oldest first</option>
              </select>
            </div>
          </div>
        </div>
        {/* TABLE */}
        <table className="table">
          <thead className="table-head">
            <tr>
              <th>NAME</th>
              <th>SERVICE</th>
              <th>DATE</th>
              <th>PROFIT</th>
            </tr>
          </thead>

          <tbody>
            {cur.map((i) => (
              <tr
                key={i.id}
                className="table-row"
                onClick={() => navigate(`/referral/${i.id}`)}
              >
                <td>{i.name}</td>
                <td>{i.serviceName}</td>
                <td>{i.date?.replaceAll("-", "/")}</td>
                <td className="td-amount">
                  $
                  {i.profit?.toLocaleString("en-US", {
                    maximumFractionDigits: 0,
                  })}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* PAGINATION */}
        <div className="pagination-wrapper">
          <p className="entries-text">
            Showing {first + 1}-{Math.min(last, list.length)} of {list.length}{" "}
            entries
          </p>

          <div className="pagination">
            <button
              className="pagination-btn"
              onClick={goPrev}
              disabled={page === 1}
            >
              Previous
            </button>

            {[...Array(pages)].map((_, index) => (
              <button
                key={index + 1}
                className={`page-number ${
                  page === index + 1 ? "active-page" : "normal-page"
                }`}
                onClick={() => setPage(index + 1)}
              >
                {index + 1}
              </button>
            ))}

            <button
              className="pagination-btn"
              onClick={goNext}
              disabled={page === pages}
            >
              Next
            </button>
          </div>
        </div>
        <Footer />
      </div>
    </>
  );
};

export default Dashboard;
