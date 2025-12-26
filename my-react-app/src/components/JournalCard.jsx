function JournalCard({ entry }) {
  return (
    <div>
      <h4>{entry.mood}</h4>
      <p>{entry.text}</p>
      <small>{new Date(entry.date).toDateString()}</small>
    </div>
  );
}

export default JournalCard;
