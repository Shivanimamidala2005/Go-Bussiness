import "./index.css";

const ServiceSummary = (props) => {
  const { sum } = props;

  return (
    <div className="sum-box">
      <h1 className="sec-head">Service summary</h1>

      <div className="sum-card">
        <div>
          <p>Service</p>
          <h1>{sum.service}</h1>
        </div>

        <div>
          <p>Your Referrals</p>
          <h1>{sum.yourReferrals}</h1>
        </div>

        <div>
          <p>Active Referrals</p>
          <h1>{sum.activeReferrals}</h1>
        </div>

        <div>
          <p>Total Ref. Earnings</p>
          <h1>{sum.totalRefEarnings}</h1>
        </div>
      </div>
    </div>
  );
};

export default ServiceSummary;
