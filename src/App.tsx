import './index.css';

function App() {
  return (
    <div className="layouts-wrapper">

      {/* --- LUXURY AESTHETIC POST 1 --- */}
      <div className="post">
        {/* Soft elegant background shapes */}
        <div className="arch-bg" />
        <div className="blur-blob" />

        <div className="content post-1">
          <div className="aesthetic-tag">Since 2026</div>
          <h1 className="aesthetic-title">Abhidnya Agro</h1>
          <h2 className="aesthetic-subtitle">Industries</h2>

          <div className="divider-aesthetic" />

          <div className="aesthetic-body">
            <p>
              An established organization equipped with a fully functional processing unit, committed to highest-grade manufacturing.
            </p>
            <p>
              We operate exclusively as a <strong>manufacturer-first</strong> entity focused on processing essential food grains and pulses for standard and premium markets.
            </p>
          </div>

          <div className="aesthetic-footer-text">
            Operational & Retail Readiness Overview
          </div>
        </div>
      </div>

      {/* --- LUXURY AESTHETIC POST 2 --- */}
      <div className="post">
        {/* Soft elegant background shapes */}
        <div className="blur-blob-2" />

        <div className="content post-2">
          <div className="title-container">
            <div className="aesthetic-tag">Product Portfolio</div>
            <h1 className="aesthetic-title">Manufactured Categories</h1>
          </div>

          <div className="menu-layout">
            <div className="menu-column">
              <h3 className="menu-header">Premium Rice</h3>
              <ul className="menu-list">
                {['Indrayani', 'Kolam (1008)', 'Kolam Steam', 'Basmati – Gold', 'Basmati – Super'].map(item => (
                  <li key={item}><span>{item}</span><span /></li>
                ))}
              </ul>
            </div>

            <div className="menu-column">
              <h3 className="menu-header">Pulses & Staples</h3>
              <ul className="menu-list">
                {['Moong Dal', 'Chana Dal', 'Toor Dal', 'Urad Dal', 'Nagli', 'Til', 'Chavali', 'Moth', 'Moong'].map(item => (
                  <li key={item}><span>{item}</span><span /></li>
                ))}
              </ul>
            </div>
          </div>

          <div className="post-footer">
            <div className="footer-stamp">
              Available • 1kg Packaged Format & Bulk Supply • Wholesale
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}

export default App;
