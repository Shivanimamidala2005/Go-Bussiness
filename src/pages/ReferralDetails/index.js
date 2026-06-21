import { useEffect, useState } from "react";
import { useLocation, useParams, Link } from "react-router-dom";
import Cookies from "js-cookie";

import Navbar from "../../components/Navbar";
import { refUrl } from "../../services/api";
import "./index.css";

const ReferralDetails = () => {
  const { id: pathId } = useParams();
  const location = useLocation();
  const queryId = new URLSearchParams(location.search).get("id");
  const pathIdFallback = location.pathname.split("/").filter(Boolean).pop();
  const id =
    pathId ||
    queryId ||
    (pathIdFallback &&
    pathIdFallback !== "referral" &&
    pathIdFallback !== "refferal"
      ? pathIdFallback
      : null);

  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [debugMessage, setDebugMessage] = useState("");

  useEffect(() => {
    const getData = async () => {
      if (!id) {
        setDebugMessage(
          `Missing ID: pathId=${pathId} queryId=${queryId} fallback=${pathIdFallback}`,
        );
        setNotFound(true);
        setLoading(false);
        return;
      }

      const token = Cookies.get("jwt_token");

      try {
        const res = await fetch(`${refUrl}?search=&sort=desc`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await res.json();

        if (!res.ok) {
          setDebugMessage(`API returned ${res.status}`);
          setNotFound(true);
          setLoading(false);
          return;
        }

        const referrals = data?.data?.referrals || [];
        const raw = referrals.find((ref) => String(ref.id) === String(id));

        if (raw) {
          setItem(raw);
          setNotFound(false);
        } else {
          setDebugMessage(
            `Referral not found in dashboard referrals for id=${id}`,
          );
          setNotFound(true);
        }

        setLoading(false);
      } catch (err) {
        setDebugMessage(`Fetch error: ${err.message}`);
        setNotFound(true);
        setLoading(false);
      }
    };

    getData();
  }, [id, pathId, queryId, pathIdFallback]);

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="det">
          <p>Loading...</p>
        </div>
      </>
    );
  }

  if (notFound) {
    return (
      <>
        <Navbar />
        <div className="det">
          <h1>404</h1>
          <p>Page not found</p>
          <p style={{ color: "#888", marginTop: 12 }}>
            {debugMessage || "No referral data available."}
          </p>

          <Link to="/" className="back">
            Back to dashboard
          </Link>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <div className="det">
        <Link to="/" className="back-link">
          ← Back to dashboard
        </Link>

        <h1 className="details-heading">Referral Details</h1>

        <p className="details-subtitle">
          Full information for this referral partner.
        </p>

        <div className="details-card">
          <div className="card-header">
            <h2>{item.name}</h2>
            <span className="service-badge">{item.serviceName}</span>
          </div>

          <div className="details-row">
            <span>REFERRAL ID</span>
            <strong>{item.id}</strong>
          </div>

          <div className="details-row">
            <span>NAME</span>
            <strong>{item.name}</strong>
          </div>

          <div className="details-row">
            <span>SERVICE NAME</span>
            <strong>{item.serviceName}</strong>
          </div>

          <div className="details-row">
            <span>DATE</span>
            <strong>{item.date?.replaceAll("-", "/")}</strong>
          </div>

          <div className="details-row">
            <span>PROFIT</span>
            <strong>
              ${" "}
              {(item.profit || 0).toLocaleString("en-US", {
                maximumFractionDigits: 0,
              })}
            </strong>
          </div>
        </div>
      </div>
    </>
  );
};

export default ReferralDetails;
