// Renders a string, turning **words** into bold text.
const RichText = ({ text }) =>
  text.split("**").map((part, i) =>
    i % 2 === 1 ? (
      <span key={i} className="font-semibold text-foreground">
        {part}
      </span>
    ) : (
      part
    )
  );

export default RichText;
