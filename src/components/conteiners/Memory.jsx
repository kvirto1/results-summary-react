import "../shared/Components.css";
import ReactionImage from "/images/icon-memory.svg";

export default function Memory() {
  return (
    <div className="box yellow">
        <div className="forRow">
        <img src={ReactionImage} alt="ReactionImage" />
        <h3>Reaction</h3>
        </div>

        <div>
            <span className="rateNum">80 </span>
            <span className="maxRateNum">/ 100</span>
        </div>
    </div>
  )
}