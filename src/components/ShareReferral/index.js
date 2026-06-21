import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import Cookies from "js-cookie";

import Navbar from "../../components/Navbar";
import { refUrl } from "../../services/api";
import "./index.css";

const ReferralDetails = () => {
  const { id } = useParams();
  const [item, setItem] = useState(null);

  const getData = async () => {
    const token = Cookies.get("jwt_token");

    const res = await fetch(`${refUrl}?id=${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await res.json();

    if (res.ok) {
      setItem(data.data.referral || data.data);
    }
  };

  useEffect(() => {
    getData();
  }, [id]);

  return (
    <>
      <Navbar />

      <div className="det">
        {!item ? (
          <h2>Referral not found</h2>
        ) : (
          <>
            <h1>Referral Details</h1>

            <h2>{item.name}</h2>

            <div className="box">
              <p>
                <b>Referral ID:</b> {item.id}
              </p>
              <p>
                <b>Service Name:</b> {item.serviceName}
              </p>
              <p>
                <b>Date:</b> {item.date.replaceAll("-", "/")}
              </p>
              <p>
                <b>Profit:</b>{" "}
                {"$" +
                  item.profit.toLocaleString("en-US", {
                    maximumFractionDigits: 0,
                  })}
              </p>
            </div>

            <Link className="back" to="/">
              ← Back to dashboard
            </Link>
          </>
        )}
      </div>
    </>
  );
};

export default ReferralDetails;
