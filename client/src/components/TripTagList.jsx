export default function TripTagList({ tags, onTagSelect }) {
  return (
    <p className="trip-tag-list">
      <span className="trip-tag-list__label">หมวด</span>{" "}
      {tags.map((tag, index) => {
        const isLastTag = index === tags.length - 1;

        return (
          <span key={tag}>
            {index > 0 ? " " : null}
            {isLastTag && tags.length > 1 ? "และ " : null}
            <button
              className="trip-tag-list__tag"
              type="button"
              onClick={() => onTagSelect(tag)}
            >
              {tag}
            </button>
          </span>
        );
      })}
    </p>
  );
}
