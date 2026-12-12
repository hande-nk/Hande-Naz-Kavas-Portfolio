/** Three screens from the Plate design. Sample data, labelled where it is shown. */
export default function PlatePhones({ big = false }: { big?: boolean }) {
  return (
    <div className={`phones${big ? " big" : ""}`} role="img" aria-label="Three screens from the Plate design, with sample data: a photo of a plate, the dishes matched to today's Dewick menu, and a week of lunch ratings">
      <div className={`phone${big ? "" : " tilt-l"}`} style={big ? { height: 480 } : undefined}>
        <div className="screen dark">
          <p className="mono" style={{ margin: 0, fontSize: 11, color: "var(--fog)" }}>
            Dewick, lunch
          </p>
          <div className="viewfinder">
            <div className="plate" style={big ? { width: 150, height: 150 } : undefined}>
              <i style={{ left: "20%", top: "22%", width: "36%", height: "30%", background: "#c8742a" }} />
              <i style={{ right: "18%", top: "27%", width: "30%", height: "35%", background: "#efe3bf" }} />
              <i style={{ left: "33%", bottom: "16%", width: "35%", height: "23%", background: "#4f8f3a" }} />
            </div>
          </div>
          <span className="shutter" style={big ? { marginBottom: 18 } : undefined} />
        </div>
      </div>
      <div className="phone keep" style={big ? { height: 520 } : undefined}>
        <div className="screen light">
          <p className="t">Matched to today&apos;s Dewick menu</p>
          <p className="row"><b>Chicken tikka masala</b><span>1 serving</span></p>
          <p className="row"><b>Basmati rice</b><span>1 cup</span></p>
          <p className="row"><b>Roasted broccoli</b><span>Half a cup</span></p>
          {big && (
            <p className="row">
              <b>How was lunch?</b>
              <span style={{ display: "flex", gap: 6, marginTop: 6 }}>
                {[1, 2, 3, 4].map((i) => <i key={i} style={{ width: 20, height: 20, borderRadius: "50%", background: "var(--mustard)" }} />)}
                <i style={{ width: 20, height: 20, borderRadius: "50%", border: "2px solid #b8b8b4", boxSizing: "border-box" }} />
              </span>
            </p>
          )}
          <span className="log-btn" style={big ? { background: "var(--ink)", color: "var(--chalk)", marginBottom: 8 } : undefined}>Log lunch</span>
        </div>
      </div>
      <div className={`phone${big ? "" : " tilt-r"}`} style={big ? { height: 450 } : undefined}>
        <div className="screen dark">
          <p className="t">Lunch this week</p>
          <div className="bars">
            {[60, 80, 40, 100, 70].map((h, i) => <i key={i} style={{ height: `${h}%` }} />)}
          </div>
          <p className="days"><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span></p>
          <p className="tip">Feeling under the weather? Carm has lentil soup tonight.</p>
        </div>
      </div>
    </div>
  );
}
