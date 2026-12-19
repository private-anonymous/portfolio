const paragraphs = [
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
];

export default function LoremFiller() {
  return (
    <div className="flex-1 space-y-4 text-xs md:text-base leading-relaxed text-mute">
      {paragraphs.map((p, i) => (
        <p key={i}>{p}</p>
      ))}
    </div>
  );
}
