const speakerSlots = [
  { id: "policy", perspective: "Policy & public leadership", tone: "forest" },
  { id: "finance", perspective: "Climate finance & investment", tone: "sage" },
  {
    id: "projects",
    perspective: "Infrastructure & project delivery",
    tone: "sand",
  },
  { id: "knowledge", perspective: "Research & innovation", tone: "teal" },
];

/** Editorial placeholders; replace with approved speaker profiles once supplied. */
export function SummitSpeakers() {
  return (
    <div
      role="group"
      className="summit-speakers"
      id="summit-speakers"
      aria-labelledby="summit-speakers-title"
    >
      <div className="summit-speakers__header">
        <h3 id="summit-speakers-title">Summit speakers</h3>
        <span>Lineup to be announced</span>
      </div>
      <ul
        className="summit-speakers__grid"
        aria-label="Illustrative speaker placeholders"
      >
        {speakerSlots.map((slot, index) => (
          <li
            key={slot.id}
            className={`speaker-card speaker-card--${slot.tone}`}
          >
            <div className="speaker-card__portrait" aria-hidden="true">
              <span className="speaker-card__index">
                {String(index + 1).padStart(2, "0")}
              </span>
              <svg viewBox="0 0 280 300" focusable="false">
                <path
                  className="speaker-card__arch"
                  d="M35 300V135a105 105 0 0 1 210 0v165M51 300V135a89 89 0 0 1 178 0v165"
                />
                <circle
                  className="speaker-card__silhouette"
                  cx="140"
                  cy="128"
                  r="42"
                />
                <path
                  className="speaker-card__silhouette"
                  d="M45 300v-30a95 95 0 0 1 190 0v30Z"
                />
                <path
                  className="speaker-card__detail"
                  d="m106 204 34 35 34-35M140 239v61"
                />
              </svg>
              <span className="speaker-card__pending">Profile coming soon</span>
            </div>
            <div className="speaker-card__caption">
              <p>{slot.perspective}</p>
              <h4>Speaker to be announced</h4>
              <span>Name & affiliation to follow</span>
            </div>
          </li>
        ))}
      </ul>
      <p className="summit-speakers__note">
        Illustrative speaker slots · Perspectives shown for layout preview, not
        confirmed participants.
      </p>
    </div>
  );
}
