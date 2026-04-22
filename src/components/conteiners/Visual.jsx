import "../shared/Components.css";
import ReactionImage from "/images/icon-visual.svg";

export default function Visual() {
  return (
    <div className="box blue">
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