const ContestPage = () => {
  return (
    <div className="contest-landing">
      <style>{`
@import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800;900&display=swap');
.contest-landing { font-family: Montserrat, system-ui, sans-serif; color: #fff; background: #001E62; width: 100%; overflow: hidden; }
.contest-landing *, .contest-landing *::before, .contest-landing *::after { box-sizing: border-box; }
.contest-landing h1, .contest-landing h2, .contest-landing h3, .contest-landing h4, .contest-landing p { font-family: inherit; }
.contest-landing a { color: inherit; }
.contest-landing a:hover { filter: brightness(1.12); }
.contest-landing details summary { cursor: pointer; list-style: none; }
.contest-landing details summary::-webkit-details-marker { display: none; }
.contest-landing details[open] .faq-plus { transform: rotate(45deg); display: inline-block; }
.contest-landing section#top > div:first-child > div:last-child { padding-top: 180px !important; }
.contest-landing [aria-disabled="true"] { opacity: .65; cursor: not-allowed; }
@media (max-width: 767px) {
 .contest-landing h1 { font-size: clamp(40px, 12vw, 64px) !important; }
 .contest-landing h2 { font-size: clamp(30px, 8vw, 44px) !important; }
 .contest-landing section { padding-top: 64px !important; padding-bottom: 64px !important; }
 .contest-landing section#top { padding-top: 0 !important; }
 .contest-landing section#top > div:first-child { min-height: 680px !important; }
 .contest-landing section#top > div:first-child > div:last-child { padding-top: 170px !important; }
 .contest-landing section > div { padding-left: 20px !important; padding-right: 20px !important; }
 .contest-landing #apply > div > div { padding: 42px 24px !important; }
 .contest-landing #apply h2 { font-size: clamp(32px, 9vw, 48px) !important; }
}
`}</style>
      <section id="top" style={{background: "#091D52", padding: "0 0 72px"}}>
        <div style={{position: "relative", minHeight: "720px", display: "flex", alignItems: "center", overflow: "hidden"}}>
          <img src="/src/images/contest-hero-2027.jpg" alt="Finalists, jury and coaches on stage at the START Contest 2025–26 final" style={{position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover", objectPosition: "60% 35%"}} />
          <div aria-hidden="true" style={{position: "absolute", inset: "0", background: "linear-gradient(90deg, rgba(9,29,82,0.96) 0%, rgba(9,29,82,0.86) 42%, rgba(9,29,82,0.45) 75%, rgba(9,29,82,0.35) 100%)"}}>
          </div>
          <div aria-hidden="true" style={{position: "absolute", left: "0", right: "0", bottom: "0", height: "160px", background: "linear-gradient(180deg, rgba(9,29,82,0) 0%, #091D52 100%)"}}>
          </div>
          <div style={{position: "relative", width: "100%", maxWidth: "1200px", margin: "0 auto", padding: "96px 32px 72px", boxSizing: "border-box"}}>
            <div style={{maxWidth: "640px", display: "flex", flexDirection: "column", gap: "28px"}}>
              <div style={{display: "flex", alignItems: "center", gap: "10px", fontSize: "12px", fontWeight: "700", letterSpacing: "2px", textTransform: "uppercase", color: "#FF671F"}}>
                <span style={{width: "8px", height: "8px", borderRadius: "999px", background: "#FF671F"}}>
                </span>
                16th edition · March – May 2027
              </div>
              <h1 style={{margin: "0", fontSize: "80px", lineHeight: "0.98", fontWeight: "900", letterSpacing: "-1.5px", textTransform: "uppercase"}}>
                Your idea.
                <br />
                <span style={{color: "#FF671F"}}>
                  Your startup.
                </span>
              </h1>
              <p style={{margin: "0", fontSize: "19px", lineHeight: "1.6", color: "rgba(255,255,255,0.9)", maxWidth: "560px"}}>
                12 weeks to turn an idea into a real project — with personal coaching, hands-on workshops, a jury of founders and investors, and a prize worth up to{" "}
                <strong style={{color: "#fff"}}>
                  CHF 40'000
                </strong>
                {" "}to launch your company.
              </p>
              <div style={{display: "flex", gap: "14px", flexWrap: "wrap", alignItems: "center"}}>
                <a href="https://docs.google.com/forms/d/e/1FAIpQLSdy6wIGBhYpZPqHRbnCb9yTTBtKntW8vPBn5lbDBONbSRjuXQ/viewform?usp=header" style={{background: "#FF671F", color: "#00002C", borderRadius: "999px", padding: "17px 30px", fontSize: "13px", fontWeight: "800", letterSpacing: "1.4px", textTransform: "uppercase", textDecoration: "none"}} target="_blank" rel="noopener noreferrer">
                  Apply now →
                </a>
                <a href="#programme" style={{border: "1px solid #fff", color: "#fff", borderRadius: "999px", padding: "16px 28px", fontSize: "13px", fontWeight: "700", letterSpacing: "1.4px", textTransform: "uppercase", textDecoration: "none"}}>
                  See the programme
                </a>
              </div>
              <div style={{display: "flex", gap: "18px", flexWrap: "wrap", alignItems: "center"}}>
                <div style={{background: "#FF671F", color: "#00002C", borderRadius: "18px", padding: "14px 20px", display: "flex", flexDirection: "column", gap: "2px"}}>
                  <span style={{fontSize: "11px", fontWeight: "700", letterSpacing: "1.5px", textTransform: "uppercase"}}>
                    Winner's prize
                  </span>
                  <span style={{fontSize: "26px", fontWeight: "900"}}>
                    up to CHF 40'000
                  </span>
                  <span style={{fontSize: "12px", fontWeight: "600"}}>
                    20k in cash + 20k in partner services
                  </span>
                </div>
                <p style={{margin: "0", fontSize: "14px", lineHeight: "1.6", color: "rgba(255,255,255,0.9)", maxWidth: "300px"}}>
                  Applications close on
                  <strong style={{color: "#fff"}}>
                    [DEADLINE DATE]
                  </strong>
                  <br />
                  Free · 5-minute application · Open to students from every Swiss university
                </p>
              </div>
            </div>
          </div>
        </div>
        <div style={{maxWidth: "1200px", margin: "0 auto", position: "relative", padding: "0 32px"}}>
          <div style={{display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "1px", background: "rgba(255,255,255,0.12)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: "20px", overflow: "hidden"}}>
            <div style={{background: "#091D52", padding: "26px 28px"}}>
              <div style={{fontSize: "40px", fontWeight: "900", color: "#FF671F"}}>
                12
              </div>
              <div style={{fontSize: "13px", fontWeight: "600", letterSpacing: "1px", textTransform: "uppercase", color: "rgba(255,255,255,0.82)"}}>
                weeks of programme
              </div>
            </div>
            <div style={{background: "#091D52", padding: "26px 28px"}}>
              <div style={{fontSize: "40px", fontWeight: "900", color: "#FF671F"}}>
                4
              </div>
              <div style={{fontSize: "13px", fontWeight: "600", letterSpacing: "1px", textTransform: "uppercase", color: "rgba(255,255,255,0.82)"}}>
                stages to the final
              </div>
            </div>
            <div style={{background: "#091D52", padding: "26px 28px"}}>
              <div style={{fontSize: "40px", fontWeight: "900", color: "#FF671F"}}>
                [N]
              </div>
              <div style={{fontSize: "13px", fontWeight: "600", letterSpacing: "1px", textTransform: "uppercase", color: "rgba(255,255,255,0.82)"}}>
                expert coaches
              </div>
            </div>
            <div style={{background: "#091D52", padding: "26px 28px"}}>
              <div style={{fontSize: "40px", fontWeight: "900", color: "#FF671F"}}>
                [N]
              </div>
              <div style={{fontSize: "13px", fontWeight: "600", letterSpacing: "1px", textTransform: "uppercase", color: "rgba(255,255,255,0.82)"}}>
                jury members
              </div>
            </div>
            <div style={{background: "#091D52", padding: "26px 28px"}}>
              <div style={{fontSize: "40px", fontWeight: "900", color: "#FF671F"}}>
                15
              </div>
              <div style={{fontSize: "13px", fontWeight: "600", letterSpacing: "1px", textTransform: "uppercase", color: "rgba(255,255,255,0.82)"}}>
                editions since [YEAR]
              </div>
            </div>
            <div style={{background: "#091D52", padding: "26px 28px"}}>
              <div style={{fontSize: "40px", fontWeight: "900", color: "#FF671F"}}>
                5 min
              </div>
              <div style={{fontSize: "13px", fontWeight: "600", letterSpacing: "1px", textTransform: "uppercase", color: "rgba(255,255,255,0.82)"}}>
                to apply, free of charge
              </div>
            </div>
          </div>
        </div>
      </section>
      <section style={{padding: "112px 0"}}>
        <div style={{maxWidth: "1200px", margin: "0 auto", padding: "0 32px", display: "flex", flexDirection: "column", gap: "56px"}}>
          <div style={{display: "flex", flexDirection: "column", gap: "16px", maxWidth: "760px"}}>
            <div style={{fontSize: "12px", fontWeight: "700", letterSpacing: "2px", textTransform: "uppercase", color: "#FF671F"}}>
              Why join
            </div>
            <h2 style={{margin: "0", fontSize: "48px", lineHeight: "1.05", fontWeight: "800", letterSpacing: "-1px", textTransform: "uppercase"}}>
              Come with an idea.
              <br />
              Leave with{" "}
              <span style={{color: "#FF671F"}}>
                something real.
              </span>
            </h2>
            <p style={{margin: "0", fontSize: "18px", lineHeight: "1.6", color: "rgba(255,255,255,0.82)"}}>
              The START Contest is a programme, not just a pitch night. Whether you win or not, every team leaves with a sharper project, a tested business model and a network.
            </p>
          </div>
          <div style={{display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "20px"}}>
            <div style={{background: "#112E69", borderRadius: "22px", padding: "30px", display: "flex", flexDirection: "column", gap: "14px"}}>
              <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#FF671F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M3 20h18M6 16l4-5 3 3 5-7">
                </path>
              </svg>
              <h3 style={{margin: "0", fontSize: "20px", fontWeight: "700"}}>
                A structured path
              </h3>
              <p style={{margin: "0", fontSize: "15px", lineHeight: "1.6", color: "rgba(255,255,255,0.82)"}}>
                Four stages take you from a 1-minute pitch to a full investor deck, with jury feedback after each one.
              </p>
            </div>
            <div style={{background: "#112E69", borderRadius: "22px", padding: "30px", display: "flex", flexDirection: "column", gap: "14px"}}>
              <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#FF671F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="9" cy="8" r="4">
                </circle>
                <path d="M2 21c0-4 3-6 7-6s7 2 7 6M17 4a4 4 0 0 1 0 8M22 21c0-3-2-5-4-5.5">
                </path>
              </svg>
              <h3 style={{margin: "0", fontSize: "20px", fontWeight: "700"}}>
                Coaches by your side
              </h3>
              <p style={{margin: "0", fontSize: "15px", lineHeight: "1.6", color: "rgba(255,255,255,0.82)"}}>
                Entrepreneurs, lawyers and investors run workshops and give you personal coaching between stages.
              </p>
            </div>
            <div style={{background: "#112E69", borderRadius: "22px", padding: "30px", display: "flex", flexDirection: "column", gap: "14px"}}>
              <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#FF671F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M8 3v3M16 3v3M4 9h16M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z">
                </path>
              </svg>
              <h3 style={{margin: "0", fontSize: "20px", fontWeight: "700"}}>
                New: networking events
              </h3>
              <p style={{margin: "0", fontSize: "15px", lineHeight: "1.6", color: "rgba(255,255,255,0.82)"}}>
                Kick-off evening, brunch, dinner with the jury: meet founders, partners and maybe your future co-founder.
              </p>
            </div>
            <div style={{background: "#112E69", borderRadius: "22px", padding: "30px", display: "flex", flexDirection: "column", gap: "14px"}}>
              <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#FF671F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4zM17 6h3v2a3 3 0 0 1-3 3M7 6H4v2a3 3 0 0 0 3 3">
                </path>
              </svg>
              <h3 style={{margin: "0", fontSize: "20px", fontWeight: "700"}}>
                Funding & visibility
              </h3>
              <p style={{margin: "0", fontSize: "15px", lineHeight: "1.6", color: "rgba(255,255,255,0.82)"}}>
                Up to CHF 40'000 for the winner: CHF 20'000 in cash and CHF 20'000 in services from our sponsors, plus a stage in front of Lausanne's startup ecosystem.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section id="programme" style={{background: "#fff", color: "#001E62", padding: "112px 0"}}>
        <div style={{maxWidth: "1200px", margin: "0 auto", padding: "0 32px", display: "flex", flexDirection: "column", gap: "56px"}}>
          <div style={{display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "32px", flexWrap: "wrap"}}>
            <div style={{display: "flex", flexDirection: "column", gap: "16px", maxWidth: "640px"}}>
              <div style={{fontSize: "12px", fontWeight: "700", letterSpacing: "2px", textTransform: "uppercase", color: "#C2410C"}}>
                The programme
              </div>
              <h2 style={{margin: "0", fontSize: "48px", lineHeight: "1.05", fontWeight: "800", letterSpacing: "-1px", textTransform: "uppercase"}}>
                From idea to final
                <br />
                in 12 weeks
              </h2>
            </div>
            <p style={{margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#333", maxWidth: "400px"}}>
              Each stage: a workshop to prepare, a deliverable, a presentation to the jury, and feedback to improve. Teams advance stage by stage until the final.
            </p>
          </div>
          <div style={{display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "16px"}}>
            <div style={{border: "1px solid #D6DCEA", borderRadius: "22px", padding: "28px", display: "flex", flexDirection: "column", gap: "12px"}}>
              <div style={{display: "flex", justifyContent: "space-between", alignItems: "center"}}>
                <span style={{fontSize: "44px", fontWeight: "900", color: "#FF671F", lineHeight: "1"}}>
                  01
                </span>
                <span style={{fontSize: "12px", fontWeight: "700", color: "#20417E"}}>
                  [DATE] March
                </span>
              </div>
              <h3 style={{margin: "0", fontSize: "21px", fontWeight: "800"}}>
                Elevator Pitch
              </h3>
              <p style={{margin: "0", fontSize: "15px", lineHeight: "1.55", color: "#333"}}>
                Problem, solution, target, value: can you make your idea clear in a few minutes?
              </p>
            </div>
            <div style={{border: "1px solid #D6DCEA", borderRadius: "22px", padding: "28px", display: "flex", flexDirection: "column", gap: "12px"}}>
              <div style={{display: "flex", justifyContent: "space-between", alignItems: "center"}}>
                <span style={{fontSize: "44px", fontWeight: "900", color: "#FF671F", lineHeight: "1"}}>
                  02
                </span>
                <span style={{fontSize: "12px", fontWeight: "700", color: "#20417E"}}>
                  [DATE] March
                </span>
              </div>
              <h3 style={{margin: "0", fontSize: "21px", fontWeight: "800"}}>
                Value Proposition
              </h3>
              <p style={{margin: "0", fontSize: "15px", lineHeight: "1.55", color: "#333"}}>
                Go talk to real customers. Prove the need exists and that your solution stands out.
              </p>
            </div>
            <div style={{border: "1px solid #D6DCEA", borderRadius: "22px", padding: "28px", display: "flex", flexDirection: "column", gap: "12px"}}>
              <div style={{display: "flex", justifyContent: "space-between", alignItems: "center"}}>
                <span style={{fontSize: "44px", fontWeight: "900", color: "#FF671F", lineHeight: "1"}}>
                  03
                </span>
                <span style={{fontSize: "12px", fontWeight: "700", color: "#20417E"}}>
                  [DATE] April
                </span>
              </div>
              <h3 style={{margin: "0", fontSize: "21px", fontWeight: "800"}}>
                Business Model
              </h3>
              <p style={{margin: "0", fontSize: "15px", lineHeight: "1.55", color: "#333"}}>
                Revenues, costs, partners, go-to-market: test whether your project can live on its own.
              </p>
            </div>
            <div style={{border: "1px solid #D6DCEA", borderRadius: "22px", padding: "28px", display: "flex", flexDirection: "column", gap: "12px"}}>
              <div style={{display: "flex", justifyContent: "space-between", alignItems: "center"}}>
                <span style={{fontSize: "44px", fontWeight: "900", color: "#FF671F", lineHeight: "1"}}>
                  04
                </span>
                <span style={{fontSize: "12px", fontWeight: "700", color: "#20417E"}}>
                  [DATE] May
                </span>
              </div>
              <h3 style={{margin: "0", fontSize: "21px", fontWeight: "800"}}>
                Pitch Deck
              </h3>
              <p style={{margin: "0", fontSize: "15px", lineHeight: "1.55", color: "#333"}}>
                Your complete deck, pitched to the jury. The best teams go to the final.
              </p>
            </div>
          </div>
          <div style={{background: "#001E62", color: "#fff", borderRadius: "26px", padding: "36px 40px", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "28px", flexWrap: "wrap"}}>
            <div style={{display: "flex", flexDirection: "column", gap: "8px"}}>
              <span style={{fontSize: "12px", fontWeight: "700", letterSpacing: "2px", textTransform: "uppercase", color: "#FF671F"}}>
                Grand final · [FINAL DATE] May 2027
              </span>
              <span style={{fontSize: "30px", fontWeight: "900", textTransform: "uppercase"}}>
                Finalists pitch live at the Nucléo
              </span>
              <span style={{fontSize: "15px", color: "rgba(255,255,255,0.82)"}}>
                Jury deliberation, partners and guests in the room, winner announced on the night.
              </span>
            </div>
            <a href="#apply" style={{background: "#FF671F", color: "#00002C", borderRadius: "999px", padding: "16px 28px", fontSize: "13px", fontWeight: "800", letterSpacing: "1.4px", textTransform: "uppercase", textDecoration: "none"}}>
              Join the race →
            </a>
          </div>
        </div>
      </section>
      <section style={{padding: "112px 0"}}>
        <div style={{maxWidth: "1200px", margin: "0 auto", padding: "0 32px", display: "flex", flexWrap: "wrap", gap: "56px"}}>
          <div style={{flex: "1 1 380px", minWidth: "0", display: "flex", flexDirection: "column", gap: "16px"}}>
            <div style={{fontSize: "12px", fontWeight: "700", letterSpacing: "2px", textTransform: "uppercase", color: "#FF671F"}}>
              Who can apply
            </div>
            <h2 style={{margin: "0", fontSize: "48px", lineHeight: "1.05", fontWeight: "800", letterSpacing: "-1px", textTransform: "uppercase"}}>
              No startup yet?
              <br />
              <span style={{color: "#FF671F"}}>
                Perfect.
              </span>
            </h2>
            <p style={{margin: "0", fontSize: "18px", lineHeight: "1.6", color: "rgba(255,255,255,0.82)"}}>
              The Contest is made for ideas and prototypes. You don't need a business background, just a problem you want to solve.
            </p>
          </div>
          <div style={{flex: "1 1 520px", minWidth: "0", display: "flex", flexDirection: "column", gap: "14px"}}>
            <div style={{background: "#112E69", borderRadius: "18px", padding: "22px 24px", display: "flex", gap: "16px", alignItems: "flex-start"}}>
              <span style={{flex: "none", width: "28px", height: "28px", borderRadius: "999px", background: "#FF671F", color: "#00002C", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "900", fontSize: "14px"}}>
                ✓
              </span>
              <span style={{fontSize: "16px", lineHeight: "1.55"}}>
                <strong>
                  Bachelor, Master or PhD student
                </strong>{" "}
                at any recognised Swiss university or higher-education school, not only UNIL and EPFL.
              </span>
            </div>
            <div style={{background: "#112E69", borderRadius: "18px", padding: "22px 24px", display: "flex", gap: "16px", alignItems: "flex-start"}}>
              <span style={{flex: "none", width: "28px", height: "28px", borderRadius: "999px", background: "#FF671F", color: "#00002C", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "900", fontSize: "14px"}}>
                ✓
              </span>
              <span style={{fontSize: "16px", lineHeight: "1.55"}}>
                <strong>
                  Teams of up to 6
                </strong>
                , with one project lead. Up to half the team can be recent alumni (graduated less than 3 years ago).
              </span>
            </div>
            <div style={{background: "#112E69", borderRadius: "18px", padding: "22px 24px", display: "flex", gap: "16px", alignItems: "flex-start"}}>
              <span style={{flex: "none", width: "28px", height: "28px", borderRadius: "999px", background: "#FF671F", color: "#00002C", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "900", fontSize: "14px"}}>
                ✓
              </span>
              <span style={{fontSize: "16px", lineHeight: "1.55"}}>
                <strong>
                  Idea or prototype stage
                </strong>
                : not yet on the market, not yet funded.
              </span>
            </div>
            <div style={{background: "#112E69", borderRadius: "18px", padding: "22px 24px", display: "flex", gap: "16px", alignItems: "flex-start"}}>
              <span style={{flex: "none", width: "28px", height: "28px", borderRadius: "999px", background: "#FF671F", color: "#00002C", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "900", fontSize: "14px"}}>
                ✓
              </span>
              <span style={{fontSize: "16px", lineHeight: "1.55"}}>
                <strong>
                  Available a few times in Lausanne
                </strong>{" "}
                between March and May for the stages and workshops.
              </span>
            </div>
          </div>
        </div>
      </section>
      <section id="rules" style={{padding: "0 0 112px"}}>
        <div style={{maxWidth: "1200px", margin: "0 auto", padding: "0 32px"}}>
          <div style={{border: "1px solid rgba(255,255,255,0.18)", borderRadius: "26px", padding: "32px 36px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "28px", flexWrap: "wrap"}}>
            <div style={{display: "flex", alignItems: "center", gap: "22px", flex: "1 1 480px", minWidth: "0"}}>
              <div style={{flex: "none", width: "64px", height: "76px", borderRadius: "12px", background: "#fff", color: "#001E62", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "4px"}}>
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#C2410C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M14 3H7a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1V7z">
                  </path>
                  <path d="M14 3v4h4M9 13h6M9 17h6">
                  </path>
                </svg>
                <span style={{fontSize: "11px", fontWeight: "800", letterSpacing: "1px"}}>
                  PDF
                </span>
              </div>
              <div style={{display: "flex", flexDirection: "column", gap: "6px"}}>
                <div style={{fontSize: "12px", fontWeight: "700", letterSpacing: "2px", textTransform: "uppercase", color: "#FF671F"}}>
                  Official rules
                </div>
                <div style={{fontSize: "22px", fontWeight: "800"}}>
                  Participant rules — START Contest 2027
                </div>
                <div style={{fontSize: "15px", lineHeight: "1.55", color: "rgba(255,255,255,0.82)"}}>
                  Eligibility, mandatory attendance, selection and prizes. Read it before you apply: applying means you accept these rules.
                </div>
              </div>
            </div>
            <span style={{flex: "none", display: "flex", alignItems: "center", gap: "10px", background: "#fff", color: "#001E62", borderRadius: "999px", padding: "16px 26px", fontSize: "13px", fontWeight: "800", letterSpacing: "1.4px", textTransform: "uppercase", textDecoration: "none"}} title="PDF pending — supply the official rules file before publication" aria-disabled="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 4v11M7 10l5 5 5-5M5 20h14">
                </path>
              </svg>
              Download the rules (PDF)
            </span>
          </div>
        </div>
      </section>
      <section style={{background: "#091D52", padding: "112px 0"}}>
        <div style={{maxWidth: "1200px", margin: "0 auto", padding: "0 32px", display: "flex", flexDirection: "column", gap: "48px"}}>
          <div style={{display: "flex", flexDirection: "column", gap: "16px", maxWidth: "700px"}}>
            <div style={{fontSize: "12px", fontWeight: "700", letterSpacing: "2px", textTransform: "uppercase", color: "#FF671F"}}>
              Coaches & jury
            </div>
            <h2 style={{margin: "0", fontSize: "48px", lineHeight: "1.05", fontWeight: "800", letterSpacing: "-1px", textTransform: "uppercase"}}>
              Learn from people
              <br />
              who've done it
            </h2>
          </div>
          <div style={{display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "20px"}}>
            <div style={{display: "flex", flexDirection: "column", gap: "14px"}}>
              <div data-picture-slot="" style={{width: "100%", aspectRatio: "1 / 1", borderRadius: "22px", background: "#20417E", color: "rgba(255,255,255,0.72)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "13px"}}>
                Portrait
              </div>
              <div>
                <div style={{fontSize: "18px", fontWeight: "700"}}>
                  Benjamin Weill
                </div>
                <div style={{fontSize: "14px", color: "rgba(255,255,255,0.72)"}}>
                  Entrepreneur, trainer & start-up coach
                </div>
              </div>
            </div>
            <div style={{display: "flex", flexDirection: "column", gap: "14px"}}>
              <div data-picture-slot="" style={{width: "100%", aspectRatio: "1 / 1", borderRadius: "22px", background: "#20417E", color: "rgba(255,255,255,0.72)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "13px"}}>
                Portrait
              </div>
              <div>
                <div style={{fontSize: "18px", fontWeight: "700"}}>
                  Réginald Bien-Aimé
                </div>
                <div style={{fontSize: "14px", color: "rgba(255,255,255,0.72)"}}>
                  Entrepreneur & community catalyst
                </div>
              </div>
            </div>
            <div style={{display: "flex", flexDirection: "column", gap: "14px"}}>
              <div data-picture-slot="" style={{width: "100%", aspectRatio: "1 / 1", borderRadius: "22px", background: "#20417E", color: "rgba(255,255,255,0.72)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "13px"}}>
                Portrait
              </div>
              <div>
                <div style={{fontSize: "18px", fontWeight: "700"}}>
                  [Coach name]
                </div>
                <div style={{fontSize: "14px", color: "rgba(255,255,255,0.72)"}}>
                  [Role, company]
                </div>
              </div>
            </div>
            <div style={{display: "flex", flexDirection: "column", gap: "14px"}}>
              <div data-picture-slot="" style={{width: "100%", aspectRatio: "1 / 1", borderRadius: "22px", background: "#20417E", color: "rgba(255,255,255,0.72)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "13px"}}>
                Portrait
              </div>
              <div>
                <div style={{fontSize: "18px", fontWeight: "700"}}>
                  [Coach name]
                </div>
                <div style={{fontSize: "14px", color: "rgba(255,255,255,0.72)"}}>
                  [Role, company]
                </div>
              </div>
            </div>
          </div>
          <div style={{border: "1px dashed rgba(255,255,255,0.3)", borderRadius: "22px", padding: "28px 32px", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "20px", flexWrap: "wrap"}}>
            <span style={{fontSize: "18px", fontWeight: "700"}}>
              Jury 2027: founders, investors and industry experts — revealed soon.
            </span>
            <span style={{fontSize: "13px", fontWeight: "700", letterSpacing: "1.4px", textTransform: "uppercase", color: "#FF671F"}}>
              Follow @[contest account]
            </span>
          </div>
        </div>
      </section>
      <section style={{padding: "112px 0"}}>
        <div style={{maxWidth: "1000px", margin: "0 auto", padding: "0 32px", display: "flex", flexDirection: "column", gap: "28px", alignItems: "center", textAlign: "center"}}>
          <span style={{fontSize: "96px", lineHeight: "0.6", fontWeight: "900", color: "#FF671F"}} aria-hidden="true">
            “
          </span>
          <p style={{margin: "0", fontSize: "32px", lineHeight: "1.35", fontWeight: "700"}}>
            [Quote from a 2025–26 finalist about what the Contest changed for their project.]
          </p>
          <div style={{display: "flex", alignItems: "center", gap: "14px"}}>
            <div data-picture-slot="" style={{width: "56px", height: "56px", borderRadius: "999px", background: "#20417E", fontSize: "10px", color: "rgba(255,255,255,0.72)", display: "flex", alignItems: "center", justifyContent: "center"}}>
              Photo
            </div>
            <div style={{textAlign: "left"}}>
              <div style={{fontSize: "16px", fontWeight: "700"}}>
                [Name]
              </div>
              <div style={{fontSize: "14px", color: "rgba(255,255,255,0.72)"}}>
                [Project] · Winner 2025–26
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="partners" style={{background: "#fff", color: "#001E62", padding: "80px 0"}}>
        <div style={{maxWidth: "1200px", margin: "0 auto", padding: "0 32px", display: "flex", flexDirection: "column", gap: "32px", alignItems: "center"}}>
          <div style={{fontSize: "12px", fontWeight: "700", letterSpacing: "2px", textTransform: "uppercase", color: "#C2410C"}}>
            They make the Contest possible
          </div>
          <div style={{width: "100%", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))", gap: "16px"}}>
            <div data-picture-slot="contain" style={{height: "90px", border: "1px solid #D6DCEA", borderRadius: "16px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "13px", color: "#20417E"}}>
              Partner logo
            </div>
            <div data-picture-slot="contain" style={{height: "90px", border: "1px solid #D6DCEA", borderRadius: "16px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "13px", color: "#20417E"}}>
              Partner logo
            </div>
            <div data-picture-slot="contain" style={{height: "90px", border: "1px solid #D6DCEA", borderRadius: "16px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "13px", color: "#20417E"}}>
              Partner logo
            </div>
            <div data-picture-slot="contain" style={{height: "90px", border: "1px solid #D6DCEA", borderRadius: "16px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "13px", color: "#20417E"}}>
              Partner logo
            </div>
            <div data-picture-slot="contain" style={{height: "90px", border: "1px solid #D6DCEA", borderRadius: "16px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "13px", color: "#20417E"}}>
              Partner logo
            </div>
          </div>
        </div>
      </section>
      <section style={{padding: "112px 0"}}>
        <div style={{maxWidth: "860px", margin: "0 auto", padding: "0 32px", display: "flex", flexDirection: "column", gap: "32px"}}>
          <div style={{display: "flex", flexDirection: "column", gap: "16px"}}>
            <div style={{fontSize: "12px", fontWeight: "700", letterSpacing: "2px", textTransform: "uppercase", color: "#FF671F"}}>
              FAQ
            </div>
            <h2 style={{margin: "0", fontSize: "48px", lineHeight: "1.05", fontWeight: "800", letterSpacing: "-1px", textTransform: "uppercase"}}>
              Good questions
            </h2>
          </div>
          <div style={{display: "flex", flexDirection: "column", gap: "12px"}}>
            <details style={{background: "#112E69", borderRadius: "18px", padding: "22px 26px"}}>
              <summary style={{display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "18px", fontWeight: "700"}}>
                Does it cost anything to take part?
                <span className="faq-plus" style={{color: "#FF671F", fontSize: "24px", lineHeight: "1"}}>
                  +
                </span>
              </summary>
              <p style={{margin: "14px 0 0", fontSize: "16px", lineHeight: "1.6", color: "rgba(255,255,255,0.82)"}}>
                No. The Contest is completely free, and applying takes about 5 minutes.
              </p>
            </details>
            <details style={{background: "#112E69", borderRadius: "18px", padding: "22px 26px"}}>
              <summary style={{display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "18px", fontWeight: "700"}}>
                What exactly does the winner get?
                <span className="faq-plus" style={{color: "#FF671F", fontSize: "24px", lineHeight: "1"}}>
                  +
                </span>
              </summary>
              <p style={{margin: "14px 0 0", fontSize: "16px", lineHeight: "1.6", color: "rgba(255,255,255,0.82)"}}>
                A prize package worth up to CHF 40'000: CHF 20'000 in cash to launch the company, and up to CHF 20'000 in services offered by our sponsors ([e.g. legal, accounting, coaching]).
              </p>
            </details>
            <details style={{background: "#112E69", borderRadius: "18px", padding: "22px 26px"}}>
              <summary style={{display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "18px", fontWeight: "700"}}>
                I'm not at UNIL or EPFL. Can I apply?
                <span className="faq-plus" style={{color: "#FF671F", fontSize: "24px", lineHeight: "1"}}>
                  +
                </span>
              </summary>
              <p style={{margin: "14px 0 0", fontSize: "16px", lineHeight: "1.6", color: "rgba(255,255,255,0.82)"}}>
                Yes. Any student from a recognised Swiss university or higher-education school can apply, as long as you can come to Lausanne for the stages.
              </p>
            </details>
            <details style={{background: "#112E69", borderRadius: "18px", padding: "22px 26px"}}>
              <summary style={{display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "18px", fontWeight: "700"}}>
                My idea is still very early. Is that OK?
                <span className="faq-plus" style={{color: "#FF671F", fontSize: "24px", lineHeight: "1"}}>
                  +
                </span>
              </summary>
              <p style={{margin: "14px 0 0", fontSize: "16px", lineHeight: "1.6", color: "rgba(255,255,255,0.82)"}}>
                That's exactly who the Contest is for. The workshops and coaching are there to help you structure it step by step.
              </p>
            </details>
            <details style={{background: "#112E69", borderRadius: "18px", padding: "22px 26px"}}>
              <summary style={{display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "18px", fontWeight: "700"}}>
                How much time does it take?
                <span className="faq-plus" style={{color: "#FF671F", fontSize: "24px", lineHeight: "1"}}>
                  +
                </span>
              </summary>
              <p style={{margin: "14px 0 0", fontSize: "16px", lineHeight: "1.6", color: "rgba(255,255,255,0.82)"}}>
                About [X] hours per week over 12 weeks. Stages and workshops are mandatory, so check your exam calendar before you apply.
              </p>
            </details>
            <details style={{background: "#112E69", borderRadius: "18px", padding: "22px 26px"}}>
              <summary style={{display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "18px", fontWeight: "700"}}>
                Who owns my project?
                <span className="faq-plus" style={{color: "#FF671F", fontSize: "24px", lineHeight: "1"}}>
                  +
                </span>
              </summary>
              <p style={{margin: "14px 0 0", fontSize: "16px", lineHeight: "1.6", color: "rgba(255,255,255,0.82)"}}>
                You do. The jury and the organisers keep the information you share confidential.
              </p>
            </details>
          </div>
        </div>
      </section>
      <section id="apply" style={{padding: "0 0 112px"}}>
        <div style={{maxWidth: "1200px", margin: "0 auto", padding: "0 32px"}}>
          <div style={{background: "#FF671F", color: "#00002C", borderRadius: "32px", padding: "72px 56px", display: "flex", flexDirection: "column", alignItems: "center", gap: "22px", textAlign: "center"}}>
            <h2 style={{margin: "0", fontSize: "60px", lineHeight: "1", fontWeight: "900", letterSpacing: "-1px", textTransform: "uppercase"}}>
              Got an idea?
              <br />
              This is where it starts.
            </h2>
            <p style={{margin: "0", fontSize: "18px", lineHeight: "1.6", maxWidth: "560px"}}>
              Applications for the 2027 edition close on
              <strong>
                [DEADLINE DATE]
              </strong>
              . It's free and takes 5 minutes.
            </p>
            <a href="https://docs.google.com/forms/d/e/1FAIpQLSdy6wIGBhYpZPqHRbnCb9yTTBtKntW8vPBn5lbDBONbSRjuXQ/viewform?usp=header" style={{background: "#00002C", color: "#fff", borderRadius: "999px", padding: "18px 34px", fontSize: "14px", fontWeight: "800", letterSpacing: "1.4px", textTransform: "uppercase", textDecoration: "none"}} target="_blank" rel="noopener noreferrer">
              Apply now ↗
            </a>
            <span style={{fontSize: "14px"}}>
              Questions?
              <span style={{color: "#00002C", fontWeight: "700"}}>
                [contest email]
              </span>
            </span>
          </div>
        </div>
      </section>
    </div>
  );
};

window.ContestPage = ContestPage;