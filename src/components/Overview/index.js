import "./index.css";

const Overview = (props) => {
  const { metrics } = props;

  return (
    <div className="overview-box">
      <h1 className="sec-head">Overview</h1>

      <div className="card-box">
        {metrics.map((each) => (
          <div className="card" key={each.id}>
            <p>{each.label}</p>
            <h1>{each.value}</h1>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Overview;
