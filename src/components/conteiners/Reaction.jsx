import "../shared/Components.css";
import ReactionImage from "/images/icon-reaction.svg";

export default function Reaction() {
  return (
    <div className="box red">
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