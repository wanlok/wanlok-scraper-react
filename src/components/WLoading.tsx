import spinner from "../assets/spinner.svg";

export const WLoading = () => {
  return (
    <div
      role="status"
      aria-label="Loading"
      style={{
        position: "fixed",
        inset: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        pointerEvents: "none",
      }}
    >
      <img src={spinner} alt="" width={40} height={40} />
    </div>
  );
};
