import React, { useState, useEffect, useRef } from 'react';

const ProofGallery = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [hoveredCard, setHoveredCard] = useState(null);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  const sectionRef = useRef(null);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const categories = ['Portraits', 'Events', 'Documentary', 'Abstract', 'Videography', 'Post-Production'];
  const isSmallOrMedium = windowWidth < 1100;

  const imageLinks = Array.from({ length: 36 }, (_, i) => `/gallery/g${String(i + 1).padStart(2, '0')}.jpg`);

  const serviceAlbums = categories.map((cat, index) => ({
    category: cat,
    title: `${cat} Portfolio`,
    images: imageLinks.slice(index * 6, (index * 6) + 6)
  }));

  const handleCategoryChange = (cat) => {
    setActiveCategory(cat);
    const offset = 90;
    const bodyRect = document.body.getBoundingClientRect().top;
    const elementRect = sectionRef.current.getBoundingClientRect().top;
    const elementPosition = elementRect - bodyRect;
    window.scrollTo({ top: elementPosition - offset, behavior: 'smooth' });
  };

  const Navigation = ({ isFooter }) => (
    <div style={{...styles.filterMenu, marginBottom: isFooter ? '10px' : '12px'}}>
      <button 
        onClick={() => handleCategoryChange('All')}
        style={{...styles.filterBtn, color: activeCategory === 'All' ? '#d4af37' : '#fff', borderColor: activeCategory === 'All' ? '#d4af37' : 'rgba(255,255,255,0.2)'}}
      >
        All Services
      </button>
      {categories.map(cat => (
        <button 
          key={cat} 
          onClick={() => handleCategoryChange(cat)}
          style={{
            ...styles.filterBtn,
            color: activeCategory === cat ? '#d4af37' : 'rgba(255,255,255,0.6)',
            borderColor: activeCategory === cat ? '#d4af37' : 'rgba(255,255,255,0.1)',
          }}
          onMouseEnter={(e) => { e.target.style.borderColor = '#d4af37'; e.target.style.color = '#fff'; }}
          onMouseLeave={(e) => { 
            if(activeCategory !== cat) {
               e.target.style.borderColor = 'rgba(255,255,255,0.1)';
               e.target.style.color = 'rgba(255,255,255,0.6)';
            }
          }}
        >
          {cat}
        </button>
      ))}
    </div>
  );

  const styles = {
    section: { 
      backgroundColor: '#050811', 
      padding: isSmallOrMedium ? '100px 5% 50px 5%' : '140px 5% 80px 5%', 
      textAlign: 'center', 
      color: 'white',
      position: 'relative',
      zIndex: 5,
      fontFamily: "'Inter', sans-serif"
    },
    /* VIEW FINDER FRAME EFFECT */
    viewfinder: {
        position: 'absolute',
        top: isSmallOrMedium ? '80px' : '90px',
        left: '50%',
        transform: 'translateX(-50%)',
        width: '90%',
        maxWidth: '1400px',
        height: '200px',
        borderLeft: '1px solid rgba(212, 175, 55, 0.3)',
        borderRight: '1px solid rgba(212, 175, 55, 0.3)',
        zIndex: -1,
        pointerEvents: 'none'
    },
    cornerTL: { position: 'absolute', top: 0, left: 0, width: '20px', height: '20px', borderTop: '2px solid #d4af37', borderLeft: '2px solid #d4af37' },
    cornerTR: { position: 'absolute', top: 0, right: 0, width: '20px', height: '20px', borderTop: '2px solid #d4af37', borderRight: '2px solid #d4af37' },
    
    heading: { 
      fontFamily: "'Bebas Neue', sans-serif",
      fontSize: isSmallOrMedium ? '38px' : '52px', 
      letterSpacing: '6px', 
      textTransform: 'uppercase', 
      marginBottom: '8px',
      marginTop: '0',
      fontWeight: '400', 
      color: '#fff'
    },
    line: { width: '60px', height: '3px', backgroundColor: '#d4af37', margin: '0 auto 25px auto' },
    filterMenu: { display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '10px' },
    filterBtn: { 
      fontFamily: "'Syncopate', sans-serif",
      background: 'none', 
      border: '1px solid', 
      padding: '10px 20px', 
      cursor: 'pointer', 
      borderRadius: '4px', 
      textTransform: 'uppercase', 
      fontSize: '10px', 
      fontWeight: '700',
      letterSpacing: '2.5px', 
      transition: '0.3s all ease' 
    },
    subLabel: { 
      fontFamily: "'Syncopate', sans-serif",
      textTransform: 'uppercase', 
      fontSize: '11px', 
      color: '#d4af37', 
      marginBottom: '35px', 
      letterSpacing: '4px', 
      opacity: 0.8, 
      marginTop: '12px' 
    },
    footerLabel: { 
      fontFamily: "'Syncopate', sans-serif",
      textTransform: 'uppercase', 
      fontSize: '11px', 
      color: '#d4af37', 
      marginBottom: '15px', 
      letterSpacing: '4px', 
      opacity: 0.8 
    },
    grid: { 
      display: 'grid', 
      gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', 
      gap: '30px', 
      maxWidth: '1400px', 
      margin: '0 auto' 
    },
    card: { 
      position: 'relative', 
      height: '450px', 
      cursor: 'pointer', 
      overflow: 'hidden', 
      borderRadius: '15px', 
      border: '1px solid rgba(255,255,255,0.08)', 
      backgroundColor: '#0a0e1a',
      transition: 'all 0.4s cubic-bezier(0.165, 0.84, 0.44, 1)'
    },
    overlay: { 
      position: 'absolute', 
      bottom: 0, left: 0, right: 0, 
      background: 'linear-gradient(to top, rgba(0,0,0,0.9) 0%, transparent 100%)', 
      padding: '35px 25px', 
      textAlign: 'left', 
      zIndex: 10 
    },
    tag: { 
      fontFamily: "'Syncopate', sans-serif",
      color: '#d4af37', 
      fontSize: '10px', 
      fontWeight: '700', 
      textTransform: 'uppercase', 
      letterSpacing: '3px' 
    },
    cardTitle: { 
      fontFamily: "'Inter', sans-serif",
      fontSize: '20px', 
      margin: '8px 0 0 0', 
      color: '#fff', 
      fontWeight: '600',
      letterSpacing: '0.5px'
    },
    compositeContainer: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gridTemplateRows: 'repeat(3, 1fr)', height: '100%', width: '100%', gap: '2px' },
    baseImg: { width: '100%', height: '100%', objectFit: 'cover', transition: 'all 0.4s ease' },
    portalContainer: { position: 'absolute', inset: 0, display: 'flex', justifyContent: 'center', alignItems: 'center', pointerEvents: 'none' },
    circleFrame: { 
      width: '160px', height: '160px', borderRadius: '50%', 
      border: '3px solid #d4af37', overflow: 'hidden', 
      boxShadow: '0 0 35px rgba(0,0,0,0.9)', zIndex: 5, backgroundColor: '#050811'
    },
    roundImg: { width: '100%', height: '100%', objectFit: 'cover' },
    singleImgWrapper: { height: '350px', borderRadius: '12px', overflow: 'hidden', border: '1px solid #1a1a1a', backgroundColor: '#0a0e1a' },
    singleImg: { width: '100%', height: '100%', objectFit: 'cover' }
  };

  return (
    <section id="proof" ref={sectionRef} style={styles.section}>
      {/* CAMERA VIEWFINDER OVERLAY ELEMENT */}
      <div style={styles.viewfinder}>
          <div style={styles.cornerTL}></div>
          <div style={styles.cornerTR}></div>
          <div style={{
              position: 'absolute', bottom: '-10px', left: '50%', transform: 'translateX(-50%)',
              fontFamily: "'Inter', sans-serif", fontSize: '9px', letterSpacing: '2px', color: 'rgba(212, 175, 55, 0.4)'
          }}></div>
      </div>

      <h2 style={styles.heading}>Project Archive</h2>
      <div style={styles.line}></div>

      <Navigation isFooter={false} />
      <p style={styles.subLabel}>Filter by Specialty</p>

      <div style={styles.grid}>
        {activeCategory === 'All' ? (
          serviceAlbums.map((album) => (
            <div 
              key={album.category} 
              style={{
                ...styles.card,
                transform: hoveredCard === album.category ? 'translateY(-8px)' : 'translateY(0)',
                borderColor: hoveredCard === album.category ? '#d4af37' : 'rgba(255,255,255,0.08)',
                boxShadow: hoveredCard === album.category ? '0 15px 40px rgba(0,0,0,0.8)' : 'none'
              }} 
              onClick={() => handleCategoryChange(album.category)}
              onMouseEnter={() => setHoveredCard(album.category)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              <div style={styles.compositeContainer}>
                {[1, 2, 3, 4, 5].map((imgIdx, gridIdx) => {
                  const gridPos = [
                    {gc: '1/2', gr: '1/2'}, {gc: '2/4', gr: '1/2'},
                    {gc: '1/2', gr: '2/4'}, {gc: '2/3', gr: '3/4'}, {gc: '3/4', gr: '3/4'}
                  ];
                  return (
                    <img 
                      key={imgIdx}
                      src={album.images[imgIdx]} 
                      style={{
                        ...styles.baseImg, 
                        gridColumn: gridPos[gridIdx].gc, 
                        gridRow: gridPos[gridIdx].gr,
                        opacity: hoveredCard === album.category ? 0.6 : 0.35,
                      }} 
                      alt="sub" 
                    />
                  )
                })}
                
                <div style={styles.portalContainer}>
                  <div style={styles.circleFrame}>
                    <img src={album.images[0]} style={styles.roundImg} alt="focus" />
                  </div>
                </div>

                <div style={styles.overlay}>
                  <span style={styles.tag}>{album.category}</span>
                  <h3 style={styles.cardTitle}>{album.title}</h3>
                </div>
              </div>
            </div>
          ))
        ) : (
          imageLinks.filter((_, i) => categories[i % 6] === activeCategory).map((img, idx) => (
            <div key={idx} style={styles.singleImgWrapper}>
              <img src={img} alt="gallery" style={styles.singleImg} />
            </div>
          ))
        )}
      </div>

      <div style={{marginTop: '50px'}}>
        <p style={styles.footerLabel}>Browse Other Services</p>
        <Navigation isFooter={true} />
      </div>
    </section>
  );
};

export default ProofGallery;