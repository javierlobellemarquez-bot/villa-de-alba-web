// Turismo.js
import { t } from '../i18n/index.js';

export function renderTurismo(data) {
  const turismoData = data.turismo || {};

  const categories = [
    {
      id: 'dining-recommendations',
      title: t('turismo.categories.dining'),
      image: '/images/restaurante.jpg'
    },
    {
      id: 'local-services-and-shops',
      title: t('turismo.categories.shops'),
      image: '/images/aceitemontefrio.jpg'
    },
    {
      id: 'montefrio-monuments',
      title: t('turismo.categories.monuments'),
      image: '/images/la villa.JPG'
    },
    {
      id: 'viewpoints',
      title: t('turismo.categories.viewpoints'),
      image: '/images/Miradornationalgeo.jpg'
    },
    {
      id: 'hiking-routes',
      title: t('turismo.categories.hiking'),
      image: '/images/rutamolinos.jpg'
    },
    {
      id: 'nearby-activities',
      title: t('turismo.categories.activities'),
      image: '/images/priegodecordoba.webp'
    }
  ];

  const hash = window.location.hash.slice(1);
  let activeSubViewIndex = -1;
  if (hash.startsWith('turismo-')) {
    const subRoute = hash.replace('turismo-', '');
    activeSubViewIndex = categories.findIndex(c => c.id === subRoute);
  }

  let subviewsHtml = '';

  categories.forEach((cat, index) => {
    const cData = turismoData[cat.id];
    if (!cData) return;

    subviewsHtml += `
      <div id="turismo-subview-${index}" style="display: ${activeSubViewIndex === index ? 'block' : 'none'}; padding-bottom: 120px; min-height: 100vh;" class="fade-in">
        
        <!-- Header -->
        <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: ${['dining-recommendations', 'local-services-and-shops', 'montefrio-monuments', 'viewpoints'].includes(cat.id) ? '22px' : (cData.type === 'immersive' ? '14px' : '10px')}; padding-top: 10px; padding-left: 16px; padding-right: 16px;">
          <button onclick="window.location.hash = '#turismo'" style="background: var(--primary); border: none; cursor: pointer; display: flex; align-items: center; justify-content: center; border-radius: 50%; width: 44px; height: 44px; flex-shrink: 0; box-shadow: 0 4px 12px rgba(0,0,0,0.15);">
            <svg viewBox="0 0 24 24" width="22" height="22" stroke="white" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round">
              <line x1="19" y1="12" x2="5" y2="12"></line>
              <polyline points="12 19 5 12 12 5"></polyline>
            </svg>
          </button>
          <div style="flex: 1; text-align: center; display: flex; flex-direction: column; align-items: center; padding: 0 10px;">
            <h2 style="font-size: 23px; font-weight: 900; color: var(--primary); letter-spacing: 0.5px; text-transform: uppercase; margin: 0; line-height: 1.1;">${cData.title}</h2>
            <p style="font-size: 11px; font-weight: 800; color: #bcaaa4; letter-spacing: 1.2px; text-transform: uppercase; margin: 2px 0 0 0; line-height: 1;">${cData.subtitle}</p>
          </div>
          <div style="width: 44px;"></div>
        </div>

        ${cData.type === 'natural' ? `
            <!-- NATURAL/HIKING ACCORDION LAYOUT -->
            <p style="text-align: center; font-size: 14px; color: #4a5d45; font-weight: 500; margin: 0 30px 24px; line-height: 1.5;">${cat.id === 'hiking-routes' ? t('turismo.hikingSubtitle') : ''}</p>
            
            <div style="display: flex; flex-direction: column; gap: 24px; padding: 0 16px;">
               ${cData.items.map((item, idx) => `
                <!-- Senderismo Card Expandable -->
                <div class="hike-card" style="position: relative; border-radius: 32px; min-height: 280px; padding-top: 80px; overflow: hidden; box-shadow: 0 15px 35px rgba(0,0,0,0.15); cursor: pointer; transition: all 0.5s cubic-bezier(0.25, 1, 0.5, 1); background: #1a1a1a; display: flex; flex-direction: column;" onclick="const d=this.querySelector('.route-desc'); const isExp=d.style.maxHeight==='380px'; document.querySelectorAll('.hike-card').forEach(c=>{ const d2=c.querySelector('.route-desc'); if(d2) { d2.style.maxHeight='0px'; d2.style.opacity='0'; } const ch2=c.querySelector('.chevron-route'); if(ch2) ch2.style.transform='rotate(0deg)'; }); if(!isExp) { d.style.maxHeight='380px'; d.style.opacity='1'; const ch=this.querySelector('.chevron-route'); if(ch) ch.style.transform='rotate(180deg)'; }">
                  <img src="${item.image}" style="width: 100%; height: 100%; object-fit: cover; position: absolute; top:0; left:0; z-index: 0; opacity: 1;" />
                  <div style="position: absolute; bottom: 0; left: 0; right: 0; height: 100%; background: linear-gradient(to top, rgba(10,25,12,0.95) 0%, rgba(10,25,12,0.5) 50%, rgba(10,25,12,0.1) 100%); z-index: 1;"></div>
                    
                  <div style="position: absolute; top: 22px; left: 22px; background: rgba(255,255,255,0.95); backdrop-filter: blur(4px); padding: 6px 14px; border-radius: 10px; font-size: 11px; font-weight: 900; color: #2f5233; display: flex; align-items: center; gap: 6px; box-shadow: 0 4px 10px rgba(0,0,0,0.2); z-index: 3;">
                     <i data-lucide="clock" style="width: 14px; height: 14px;"></i> ${item.time}
                  </div>

                  <div style="position: relative; z-index: 3; padding: 32px 28px 16px; margin-top: auto;">
                      <span style="font-size: 11px; font-weight: 800; color: #a9cba9; text-transform: uppercase; letter-spacing: 0.5px;">${item.full}</span>
                      <h3 style="color: white; font-size: 26px; font-weight: 900; margin: 4px 0 0 0; letter-spacing: -0.5px; text-shadow: 0 4px 15px rgba(0,0,0,1); line-height: 1.1;">
                         ${item.name}
                      </h3>
                      
                      <div class="route-desc" style="max-height: 0px; opacity: 0; overflow: hidden; transition: all 0.5s ease; margin-top: 15px;">
                          <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; margin-bottom: 18px;">
                             <div style="background: rgba(255,255,255,0.15); backdrop-filter: blur(8px); padding: 12px; border-radius: 16px; text-align: center; border: 1px solid rgba(255,255,255,0.1);">
                                <i data-lucide="mountain" style="width: 20px; height: 20px; color: white; margin-bottom: 4px;"></i>
                                <p style="margin: 0; font-size: 13px; font-weight: 900; color: white;">${item.dist}</p>
                                <p style="margin: 0; font-size: 9px; color: rgba(255,255,255,0.7); text-transform: uppercase;">${t('turismo.labels.distance')}</p>
                             </div>
                             <div style="background: rgba(255,255,255,0.15); backdrop-filter: blur(8px); padding: 12px; border-radius: 16px; text-align: center; border: 1px solid rgba(255,255,255,0.1);">
                                <i data-lucide="award" style="width: 20px; height: 20px; color: white; margin-bottom: 4px;"></i>
                                <p style="margin: 0; font-size: 13px; font-weight: 900; color: white;">${item.diff}</p>
                                <p style="margin: 0; font-size: 9px; color: rgba(255,255,255,0.7); text-transform: uppercase;">${t('turismo.labels.difficulty')}</p>
                             </div>
                          </div>
                          <div style="background: rgba(0,0,0,0.4); backdrop-filter: blur(4px); padding: 16px; border-radius: 16px; border: 1px solid rgba(255,255,255,0.1); margin-bottom: 20px;">
                            <p style="color: rgba(255,255,255,0.95); font-size: 14px; line-height: 1.6; margin: 0; font-weight: 500; text-shadow: 0 1px 2px rgba(0,0,0,0.5);">
                              ${item.desc}
                            </p>
                          </div>
                          <div style="display: flex; gap: 10px;">
                             <button onclick="event.stopPropagation(); window.open('${item.wikiloc}', '_blank')" style="flex: 1; background: #e6f0e6; color: #2f5233; border: none; padding: 16px 16px; border-radius: 20px; font-weight: 900; font-size: 14px; cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 8px; box-shadow: 0 6px 16px rgba(10,25,12,0.4);">
                                <i data-lucide="map" style="width: 18px; height: 18px;"></i>
                                ${t('turismo.actions.viewRoute')}
                             </button>
                             <button onclick="event.stopPropagation(); if(navigator.share) { navigator.share({title: '${item.name}', url: '${item.wikiloc}'}) } else { navigator.clipboard.writeText('${item.wikiloc}'); alert('Enlace copiado'); }" style="background: rgba(255,255,255,0.15); backdrop-filter: blur(8px); border: 1px solid rgba(255,255,255,0.2); color: white; padding: 0 20px; border-radius: 20px; font-weight: 900; cursor: pointer; display: flex; align-items: center; justify-content: center; box-shadow: 0 6px 16px rgba(0,0,0,0.2);">
                                <i data-lucide="share-2" style="width: 20px; height: 20px;"></i>
                             </button>
                          </div>
                      </div>
                      
                      <div style="display: flex; justify-content: center; margin-top: 14px;">
                         <i class="chevron-route" data-lucide="chevron-down" style="color: white; width: 24px; height: 24px; transition: transform 0.5s ease; opacity: 0.8;"></i>
                      </div>
                    </div>
                </div>
               `).join('')}
            </div>

            <style>
              .hike-card:active { transform: scale(0.97); }
            </style>

        ` : cData.type === 'immersive' ? `
          
          <div style="padding: 0 16px;">
            ${cat.id === 'viewpoints' ? `
              <!-- MIRADORES GRID -->
              <div style="display: flex; flex-direction: column;">
                ${cData.items[0] ? `
                  <!-- Featured Mirador (National Geographic STYLE REFINED) -->
                  <div class="viewpoint-card" style="position: relative; border-radius: 32px; min-height: 280px; padding-top: 80px; overflow: hidden; box-shadow: 0 15px 35px rgba(0,0,0,0.2); cursor: pointer; transition: all 0.5s cubic-bezier(0.25, 1, 0.5, 1); background: #1a1a1a; margin-bottom: 24px; border: 1px solid rgba(255, 204, 0, 0.2); display: flex; flex-direction: column;" onclick="const d=this.querySelector('.mirador-desc'); const isExp=d.style.maxHeight==='200px'; document.querySelectorAll('.viewpoint-card, .viewpoint-mini-card').forEach(c=>{ const d2=c.querySelector('.mirador-desc, .item-expand'); if(d2) { d2.style.maxHeight='0px'; d2.style.opacity='0'; } const ch2=c.querySelector('.chevron-mirador, .chevron-mini'); if(ch2) ch2.style.transform='rotate(0deg)'; }); if(!isExp) { d.style.maxHeight='200px'; d.style.opacity='1'; const ch=this.querySelector('.chevron-mirador'); if(ch) ch.style.transform='rotate(180deg)'; }">
                    <img src="${cData.items[0].image}" style="width: 100%; height: 100%; object-fit: cover; position: absolute; top:0; left:0; z-index: 0; opacity: 1;" />
                    <div style="position: absolute; bottom: 0; left: 0; right: 0; height: 100%; background: linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.3) 50%, rgba(0,0,0,0) 100%); z-index: 1;"></div>
                    
                    <!-- Top Left Badge -->
                    <div style="position: absolute; top: 22px; left: 22px; background: #FFCC00; color: #000; font-size: 10px; font-weight: 900; padding: 6px 14px; border-radius: 10px; z-index: 3; box-shadow: 0 6px 15px rgba(255, 204, 0, 0.3); display: flex; align-items: center; gap: 6px; letter-spacing: 0.5px;">
                        <div style="width: 3px; height: 12px; background: #000; border-radius: 1px;"></div>
                        ${t('turismo.labels.topRecommended')}
                    </div>

                    <!-- Bottom Content -->
                    <div style="position: relative; z-index: 3; padding: 32px 28px 12px; margin-top: auto;">
                      <h3 style="color: white; font-size: 26px; font-weight: 900; margin: 0; letter-spacing: -0.8px; text-shadow: 0 4px 15px rgba(0,0,0,1); line-height: 1.1;">
                         ${cData.items[0].name.replace('National Geographic', '<span style="color: #FFCC00;">National Geographic</span>')}
                      </h3>
                      
                      <div class="mirador-desc" style="max-height: 0px; opacity: 0; overflow: hidden; transition: all 0.5s ease; margin-top: 15px;">
                          <div style="background: rgba(0,0,0,0.4); backdrop-filter: blur(4px); padding: 14px; border-radius: 16px; border: 1px solid rgba(255,255,255,0.1);">
                            <p style="color: white; font-size: 13.5px; line-height: 1.6; margin: 0; font-weight: 600; text-shadow: 0 1px 2px rgba(0,0,0,0.5);">
                              ${cData.items[0].desc}
                            </p>
                          </div>
                          <div style="display: flex; margin-top: 18px;">
                             <button onclick="event.stopPropagation(); window.open('${cData.items[0].map}', '_blank')" style="background: #FFCC00; color: #000; border: none; padding: 12px 22px; border-radius: 16px; font-weight: 900; font-size: 13px; cursor: pointer; box-shadow: 0 8px 15px rgba(255, 204, 0, 0.4); display: flex; align-items: center; gap: 8px;">
                                <i data-lucide="navigation" style="width: 16px; height: 16px;"></i>
                                ${t('turismo.actions.openMaps')}
                             </button>
                          </div>
                      </div>
                      
                      <div style="display: flex; justify-content: center; margin-top: 12px;">
                         <i class="chevron-mirador" data-lucide="chevron-down" style="color: #FFCC00; width: 24px; height: 24px; transition: transform 0.5s ease;"></i>
                      </div>
                    </div>
                  </div>
                ` : ''}

                <!-- Secondary Miradores List -->
                <div style="display: flex; flex-direction: column; gap: 16px; margin-bottom: 30px;">
                  ${cData.items.slice(1).map(item => `
                    <div class="viewpoint-mini-card" style="background: white; border-radius: 24px; overflow: hidden; box-shadow: 0 8px 25px rgba(0,0,0,0.06); border: 1px solid rgba(0,0,0,0.02); cursor: pointer;" onclick="const d=this.querySelector('.item-expand'); const isExp=d.style.maxHeight==='300px'; document.querySelectorAll('.viewpoint-card, .viewpoint-mini-card').forEach(c=>{ const d2=c.querySelector('.mirador-desc, .item-expand'); if(d2) { d2.style.maxHeight='0px'; d2.style.opacity='0'; } const ch2=c.querySelector('.chevron-mirador, .chevron-mini'); if(ch2) ch2.style.transform='rotate(0deg)'; }); if(!isExp) { d.style.maxHeight='300px'; d.style.opacity='1'; const ch=this.querySelector('.chevron-mini'); if(ch) ch.style.transform='rotate(180deg)'; }">
                       <div style="display: flex; height: 120px; position: relative;">
                          <div style="width: 35%; position: relative;">
                             <img src="${item.image}" style="width: 100%; height: 100%; object-fit: cover;" />
                             <div style="position: absolute; top: 0; left: 0; right: 0; bottom: 0; background: linear-gradient(to right, rgba(0,0,0,0) 60%, rgba(255,255,255,1) 100%); z-index: 1;"></div>
                          </div>
                          <div style="width: 65%; padding: 20px 55px 20px 15px; display: flex; flex-direction: column; justify-content: center; background: white; z-index: 2;">
                             <h4 style="margin: 0; font-size: 16px; font-weight: 800; color: #1a202c; letter-spacing: -0.4px; line-height: 1.2; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;">${item.name}</h4>
                          </div>
                          <div style="position: absolute; top: 50%; right: 15px; transform: translateY(-50%); width: 36px; height: 36px; background: #edf2f7; border-radius: 50%; display: flex; align-items: center; justify-content: center; border: 1px solid #e2e8f0; z-index: 3;">
                             <i class="chevron-mini" data-lucide="chevron-down" style="color: #4a5568; width: 18px; height: 18px; transition: transform 0.4s ease;"></i>
                          </div>
                       </div>
                       
                       <div class="item-expand" style="max-height: 0px; opacity: 0; overflow: hidden; transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1); background: white;">
                          <div style="padding: 5px 20px 20px;">
                             <div style="height: 1px; background: #f0f4f8; margin-bottom: 20px;"></div>
                             <p style="margin: 0; font-size: 13px; line-height: 1.6; color: #4a5568; font-weight: 500;">
                                ${item.desc}
                             </p>
                             <button onclick="event.stopPropagation(); window.open('${item.map}', '_blank')" style="margin-top: 20px; width: 100%; height: 50px; background: #2d3748; color: white; border: none; border-radius: 16px; font-weight: 800; font-size: 14px; display: flex; align-items: center; justify-content: center; gap: 10px; cursor: pointer; transition: all 0.3s ease; box-shadow: 0 4px 12px rgba(0,0,0,0.1);">
                                <i data-lucide="map" style="width: 18px; height: 18px; color: #FFCC00;"></i>
                                ${t('turismo.actions.openMaps')}
                             </button>
                          </div>
                       </div>
                    </div>
                  `).join('')}
                </div>
              </div>

            ` : `
              <!-- MONUMENTS LAYOUT (WITH COMIC) -->
              ${cData.banner ? `
              <div style="margin-bottom: 20px;">
                <a href="${cData.banner.link}" target="_blank" style="display: flex; align-items: center; background: linear-gradient(135deg, #3d2b0f 0%, #5c3d1a 50%, #3d2b0f 100%); border-radius: 22px; overflow: hidden; text-decoration: none; box-shadow: 0 8px 24px rgba(92,61,26,0.35); padding: 12px 16px 12px 12px; gap: 16px; min-height: 110px;">
                  <img src="/images/echoes_montefrio_cover.png" style="width: 80px; height: 100px; object-fit: cover; flex-shrink: 0; border-radius: 14px; box-shadow: 0 6px 16px rgba(0,0,0,0.4);" />
                  <div style="flex: 1; min-width: 0;">
                    <div style="display: inline-flex; align-items: center; background: rgba(255,200,100,0.2); border: 1px solid rgba(255,200,100,0.3); padding: 3px 10px; border-radius: 10px; margin-bottom: 8px;">
                      <span style="font-size: 9px; font-weight: 900; color: #f5c87a; letter-spacing: 1px; text-transform: uppercase;">${t('turismo.labels.newComic')}</span>
                    </div>
                    <h3 style="font-size: 15px; font-weight: 900; color: #fff5e0; margin: 0 0 3px 0; letter-spacing: -0.2px; line-height: 1.2;">${cData.banner.title}</h3>
                    <p style="font-size: 11px; color: rgba(255,235,180,0.6); margin: 0 0 12px 0; line-height: 1.4; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${cData.banner.desc}</p>
                    <div style="display: inline-flex; align-items: center; background: rgba(255,200,100,0.15); border: 1px solid rgba(255,200,100,0.25); color: #f5c87a; padding: 6px 14px; border-radius: 12px; gap: 6px;">
                      <i data-lucide="book-open" style="width: 12px; height: 12px;"></i>
                      <span style="font-size: 10px; font-weight: 900; letter-spacing: 0.5px;">${t('turismo.actions.readNow')}</span>
                    </div>
                  </div>
                  <div style="color: rgba(245,200,122,0.4); flex-shrink: 0;"><i data-lucide="chevron-right" style="width: 18px; height: 18px;"></i></div>
                </a>
              </div>
              ` : ''}

              <div style="display: flex; flex-direction: column; gap: 14px;">
                ${cData.items.map(item => `
                  <div class="monument-category-card" onclick="const isExpanded = this.style.height === '380px'; document.querySelectorAll('.monument-category-card').forEach(c => { c.style.height = '100px'; const ov = c.querySelector('.overlay-content'); if(ov) ov.style.opacity = '0'; c.style.boxShadow = '0 6px 16px rgba(0,0,0,0.06)'; const ch = c.querySelector('.chevron'); if(ch) ch.style.transform = 'rotate(0deg)'; }); if(!isExpanded) { this.style.height = '380px'; const ov = this.querySelector('.overlay-content'); if(ov) ov.style.opacity = '1'; this.style.boxShadow = '0 20px 40px rgba(0,0,0,0.2)'; const ch = this.querySelector('.chevron'); if(ch) ch.style.transform = 'rotate(180deg)'; }" style="position: relative; border-radius: 24px; height: 100px; overflow: hidden; box-shadow: 0 6px 16px rgba(0,0,0,0.06); cursor: pointer; transition: all 0.5s cubic-bezier(0.25, 1, 0.5, 1); background: #1a1a1a; transform: translateZ(0);">
                    <img src="${item.image}" style="width: 100%; height: 100%; object-fit: cover; position: absolute; top:0; left:0; z-index: 0; opacity: 0.85;" />
                    <div style="position: absolute; bottom: 0; left: 0; right: 0; height: 100%; background: linear-gradient(to top, rgba(15,20,35,0.65) 0%, rgba(15,20,35,0.1) 100%); z-index: 1;"></div>
                    <div style="position: absolute; top: 0; left: 0; right: 0; height: 100px; padding: 0 24px; display: flex; justify-content: space-between; align-items: center; z-index: 3;">
                       <h3 style="color: white; font-size: 19px; font-weight: 800; margin: 0; letter-spacing: -0.3px; text-shadow: 0 2px 6px rgba(0,0,0,0.5);">${item.name}</h3>
                       <div style="width: 32px; height: 32px; background: rgba(255,255,255,0.15); backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px); border-radius: 50%; display: flex; align-items: center; justify-content: center; border: 1px solid rgba(255,255,255,0.2);">
                         <i class="chevron" data-lucide="chevron-down" style="color: white; width: 18px; height: 18px; transition: transform 0.4s ease;"></i>
                       </div>
                    </div>
                    <div class="overlay-content" style="position: absolute; bottom: 0; left: 0; right: 0; padding: 32px 24px; opacity: 0; transition: opacity 0.4s ease 0.1s; z-index: 2; pointer-events: none;">
                       <p style="color: rgba(255,255,255,0.95); font-size: 14.5px; margin: 0 0 22px 0; line-height: 1.55; font-weight: 400; pointer-events: auto;">${item.desc}</p>
                       ${item.map ? `
                       <a href="${item.map}" target="_blank" onclick="event.stopPropagation()" style="display: inline-flex; align-items: center; background: white; color: #1a1a1a; padding: 10px 20px; border-radius: 20px; font-size: 11px; font-weight: 900; letter-spacing: 0.5px; text-decoration: none; pointer-events: auto; box-shadow: 0 4px 12px rgba(0,0,0,0.15);">
                          <i data-lucide="map-pin" style="width: 14px; height: 14px; margin-right: 6px;"></i> ${t('turismo.actions.viewLocation')}
                       </a>
                       ` : ''}
                    </div>
                  </div>
                `).join('')}
              </div>
            `}
          </div>

        ` : cData.type === 'activities' ? `
          <!-- ACTIVITIES LAYOUT (INLINE EXPANSION) -->
          <div style="text-align: center; margin-bottom: 12px; padding: 0 24px;">
            <p style="font-size: 14px; color: #4a3a35; font-weight: 500; line-height: 1.5; margin: 0 auto; max-width: 340px; letter-spacing: -0.1px; opacity: 0.8;">
              ${cData.intro}
            </p>
          </div>

          ${cData.banner ? `
          <div style="padding: 0 16px; margin-bottom: 15px;">
            <a href="${cData.banner.link}" target="_blank" style="display: flex; align-items: center; background: linear-gradient(135deg, #1e1b4b 0%, #312e81 100%); border-radius: 20px; overflow: hidden; text-decoration: none; box-shadow: 0 10px 25px rgba(30, 27, 75, 0.2); padding: 12px; gap: 15px; border: 1px solid rgba(255,255,255,0.1); position: relative;">
              <div style="width: 70px; height: 95px; flex-shrink: 0; position: relative; z-index: 1;">
                <img src="${cData.banner.cover}" style="width: 100%; height: 100%; object-fit: cover; border-radius: 8px; box-shadow: 0 5px 12px rgba(0,0,0,0.3);" />
                <div style="position: absolute; inset: 0; background: linear-gradient(to bottom, transparent 40%, rgba(30, 27, 75, 0.4) 100%); border-radius: 8px;"></div>
              </div>
              <div style="flex: 1; z-index: 1;">
                <div style="display: inline-flex; align-items: center; background: rgba(0, 242, 254, 0.1); padding: 3px 8px; border-radius: 6px; margin-bottom: 6px; border: 1px solid rgba(0, 242, 254, 0.2);">
                  <i data-lucide="sparkles" style="width: 8px; height: 8px; color: #00f2fe; margin-right: 4px;"></i>
                  <span style="font-size: 7.5px; font-weight: 900; color: #00f2fe; letter-spacing: 1px; text-transform: uppercase;">${t('turismo.labels.extraContent')}</span>
                </div>
                <h3 style="font-size: 16px; font-weight: 900; color: #fff; margin: 0 0 4px 0; letter-spacing: -0.3px; line-height: 1.1;">${cData.banner.title}</h3>
                <p style="font-size: 10.5px; color: rgba(255,255,255,0.6); margin: 0 0 10px 0; line-height: 1.3; font-weight: 400;">${cData.banner.desc}</p>
                <div style="display: inline-flex; align-items: center; gap: 6px; background: #00f2fe; color: #1e1b4b; padding: 6px 14px; border-radius: 10px; font-size: 10.5px; font-weight: 950; box-shadow: 0 4px 10px rgba(0, 242, 254, 0.2);">
                  <i data-lucide="book-open" style="width: 12px; height: 12px;"></i>
                  <span>${t('turismo.actions.readNow')}</span>
                </div>
              </div>
              <div style="color: rgba(255,255,255,0.15);"><i data-lucide="chevron-right" style="width: 18px; height: 18px;"></i></div>
            </a>
          </div>
          ` : ''}

          <div style="padding: 0 16px; display: grid; grid-template-columns: 1fr; gap: 16px;">
            ${cData.items.map(item => `
              <div class="activity-inline-card" 
                   id="activity-${item.id}"
                   onclick="const card=this; const wasExp=card.classList.contains('expanded'); document.querySelectorAll('.activity-inline-card').forEach(c=>c.classList.remove('expanded')); if(!wasExp) card.classList.add('expanded');"
                   style="position: relative; border-radius: 28px; overflow: hidden; cursor: pointer; box-shadow: 0 10px 25px rgba(0,0,0,0.08); transition: all 0.5s cubic-bezier(0.25, 1, 0.5, 1); background: white; border: 1px solid rgba(0,0,0,0.02); margin-bottom: 4px;">
                
                <div style="height: 160px; position: relative; overflow: hidden; pointer-events: none;">
                  <img src="${item.image}" style="width: 100%; height: 100%; object-fit: cover; position: absolute;" />
                  <div style="position: absolute; inset: 0; background: linear-gradient(to right, ${item.essence.color}dd 0%, transparent 80%);"></div>
                  
                  <div style="position: relative; z-index: 2; height: 100%; padding: 24px; display: flex; flex-direction: column; justify-content: center;">
                    <div style="width: 38px; height: 38px; background: rgba(255,255,255,0.25); backdrop-filter: blur(8px); border-radius: 12px; display: flex; align-items: center; justify-content: center; margin-bottom: 12px; border: 1px solid rgba(255,255,255,0.35);">
                      <i data-lucide="${item.essence.icon}" style="color: white; width: 20px; height: 20px;"></i>
                    </div>
                    <h3 style="color: white; font-size: 20px; font-weight: 900; margin: 0; text-shadow: 0 2px 10px rgba(0,0,0,0.3); letter-spacing: -0.5px;">${item.name}</h3>
                    <div style="display: flex; align-items: center; gap: 8px; margin-top: 6px;">
                      <span style="font-size: 9px; font-weight: 800; color: rgba(255,255,255,0.95); text-transform: uppercase; letter-spacing: 1px; background: rgba(0,0,0,0.2); padding: 2px 8px; border-radius: 6px;">${item.details.distance}</span>
                    </div>
                  </div>
                  
                  <div style="position: absolute; top: 24px; right: 24px; z-index: 2; width: 32px; height: 32px; background: rgba(255,255,255,0.2); border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white;">
                    <i data-lucide="chevron-down" class="chevron-activity" style="width: 18px; height: 18px; transition: transform 0.4s ease;"></i>
                  </div>
                </div>

                <div class="expand-content" style="transition: all 0.5s ease; background: white;">
                  <div style="padding: 24px;">
                    <div style="margin-bottom: 22px;">
                      <p style="font-size: 14.5px; line-height: 1.6; color: #4b5563; margin: 0; font-weight: 500; font-style: italic; border-left: 3px solid ${item.essence.color}33; padding-left: 14px;">
                        "${item.details.summary}"
                      </p>
                    </div>

                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 24px;">
                      <div style="background: #f8fafc; padding: 10px 14px; border-radius: 16px; border: 1px solid #edf2f7; display: flex; align-items: center; gap: 8px;">
                        <div style="color: ${item.essence.color}"><i data-lucide="map-pin" style="width: 14px; height: 14px;"></i></div>
                        <div>
                          <p style="margin: 0; font-size: 8px; font-weight: 800; color: #94a3b8; text-transform: uppercase;">${t('turismo.labels.distance')}</p>
                          <p style="margin: 0; font-size: 13px; font-weight: 900; color: #334155;">${item.details.distance}</p>
                        </div>
                      </div>
                      <div style="background: #f8fafc; padding: 10px 14px; border-radius: 16px; border: 1px solid #edf2f7; display: flex; align-items: center; gap: 8px;">
                        <div style="color: ${item.essence.color}"><i data-lucide="clock" style="width: 14px; height: 14px;"></i></div>
                        <div>
                          <p style="margin: 0; font-size: 8px; font-weight: 800; color: #94a3b8; text-transform: uppercase;">${t('turismo.labels.time')}</p>
                          <p style="margin: 0; font-size: 13px; font-weight: 900; color: #334155;">${item.details.duration}</p>
                        </div>
                      </div>
                    </div>

                    <div style="margin-bottom: 24px;">
                      <h4 style="font-size: 12px; font-weight: 900; color: #64748b; margin: 0 0 8px 0; text-transform: uppercase; letter-spacing: 1px;">${t('turismo.labels.whatToSee')}</h4>
                      <p style="font-size: 14px; line-height: 1.6; color: #334155; margin: 0; font-weight: 500;">${item.details.whatToSee}</p>
                    </div>

                    <div style="background: ${item.essence.color}08; padding: 20px; border-radius: 20px; border: 2px dashed ${item.essence.color}25;">
                      <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 8px;">
                        <i data-lucide="star" style="color: ${item.essence.color}; width: 14px; height: 14px; fill: ${item.essence.color};"></i>
                        <h4 style="font-size: 12px; font-weight: 900; color: ${item.essence.color}; margin: 0; text-transform: uppercase; letter-spacing: 0.5px;">${t('turismo.labels.recommendation')}</h4>
                      </div>
                      <p style="font-size: 13px; line-height: 1.5; color: #475569; margin: 0; font-weight: 600;">${item.details.recom}</p>
                    </div>
                  </div>
                </div>
              </div>
            `).join('')}
          </div>

          <style>
            .expand-content { max-height: 0; opacity: 0; overflow: hidden; }
            .activity-inline-card.expanded { transform: translateY(-3px); box-shadow: 0 15px 35px rgba(0,0,0,0.12); }
            .activity-inline-card.expanded .expand-content { max-height: 800px; opacity: 1; border-top: 1px solid #f1f5f9; }
            .activity-inline-card.expanded .chevron-activity { transform: rotate(180deg); }
            .activity-inline-card:active { transform: scale(0.97); }
          </style>
        ` : `
          <!-- Standard Custom Cards (Restaurants/Supermarkets logic) -->
          <div style="padding: 0 16px; display: flex; flex-direction: column; gap: 12px;">
            ${cData.items.map(item => `
              <div onclick="const p=this.querySelector('.desc-text'); if(p.style.webkitLineClamp==='2' || !p.style.webkitLineClamp){ p.style.webkitLineClamp='unset'; p.style.display='block'; } else { p.style.display='-webkit-box'; p.style.webkitLineClamp='2'; }" style="cursor: pointer; display: flex; align-items: flex-start; background: #ffffff; border-radius: 20px; padding: 12px; box-shadow: 0 6px 16px rgba(0,0,0,0.04), 0 2px 4px rgba(0,0,0,0.02);">
                <div style="width: 60px; height: 60px; background: #f2efe9; border-radius: 16px; display: flex; align-items: center; justify-content: center; font-size: 28px; flex-shrink: 0; margin-right: 14px;">
                  <span>${item.icon}</span>
                </div>
                <div style="flex: 1; min-width: 0; padding-top: 2px;">
                  <h3 style="font-size: 15px; font-weight: 800; color: #2d3748; margin: 0 0 4px 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${item.name}</h3>
                  <p class="desc-text" style="font-size: 12.5px; color: #718096; margin: 0 0 10px 0; line-height: 1.4; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;">${item.desc}</p>
                  <a href="${item.map}" target="_blank" onclick="event.stopPropagation()" style="display: inline-flex; align-items: center; background: #eef7f0; color: #168f5c; padding: 5px 10px; border-radius: 12px; font-size: 10px; font-weight: 800; letter-spacing: 0.5px; text-decoration: none;">
                    <i data-lucide="map-pin" style="width: 12px; height: 12px; margin-right: 4px;"></i>
                    ${t('turismo.actions.openMaps')}
                  </a>
                </div>
              </div>
            `).join('')}
          </div>
        `}
      </div>
    `;
  });


  return `
    <div class="fade-in" style="min-height: 100vh;"> <!-- Ensures background color spans nicely -->
      
      <!-- MAIN GRID VIEW -->
      <div id="turismo-grid-view" style="display: ${activeSubViewIndex === -1 ? 'block' : 'none'}; padding-bottom: 120px;">
        <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 28px; padding-top: 10px; padding-left: 16px; padding-right: 16px;">
          <button onclick="window.history.back()" style="background: var(--primary); border: none; cursor: pointer; display: flex; align-items: center; justify-content: center; border-radius: 50%; width: 44px; height: 44px; flex-shrink: 0; box-shadow: 0 4px 12px rgba(0,0,0,0.15);">
            <svg viewBox="0 0 24 24" width="22" height="22" stroke="white" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round">
              <line x1="19" y1="12" x2="5" y2="12"></line>
              <polyline points="12 19 5 12 12 5"></polyline>
            </svg>
          </button>
          
          <div style="flex: 1; text-align: center;">
            <h2 style="font-size: 28px; font-weight: 900; color: var(--primary); letter-spacing: 1px; text-transform: uppercase; margin: 0;">${t('turismo.title')}</h2>
            <div style="width: 30px; height: 3px; background-color: #94a87c; margin: 4px auto 0; border-radius: 2px; opacity: 0.7;"></div>
          </div>
          
          <div style="width: 44px;"></div>
        </div>
        
        <div style="text-align: center; margin-bottom: 24px; padding: 0 30px;">
          <p style="font-size: 16px; color: #4a3a35; margin: 12px 0 0; opacity: 0.8; font-weight: 500;">${t('turismo.subtitle')}</p>
          <div style="display: flex; align-items: center; justify-content: center; gap: 6px; margin-top: 14px;">
            <span style="display: block; width: 3px; height: 3px; border-radius: 50%; background: var(--primary); opacity: 0.3;"></span>
            <span style="display: block; width: 24px; height: 2px; border-radius: 2px; background: var(--primary);"></span>
            <span style="display: block; width: 3px; height: 3px; border-radius: 50%; background: var(--primary); opacity: 0.3;"></span>
          </div>
        </div>
        
        <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; padding: 0 16px; margin-top: 20px;">
          ${categories.map((cat, index) => {
    const onClick = `window.location.hash = '#turismo-${cat.id}'`;

    return `
              <div onclick="${onClick}" style="position: relative; border-radius: 24px; height: 185px; overflow: hidden; box-shadow: 0 8px 20px rgba(0,0,0,0.12); cursor: pointer; background: #2d3748;">
                ${cat.badge ? `<div class="tourism-badge ${cat.badgeClass || ''}">${cat.badge}</div>` : ''}
                <!-- Imagen principal -->
                <img src="${cat.image}" style="width: 100%; height: 100%; object-fit: cover;" alt="${cat.title}">
                
                <!-- Degradado de legibilidad (más sutil y bajo) -->
                <div style="position: absolute; inset: 0; background: linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.3) 25%, transparent 60%);"></div>
                
                <!-- Título Superpuesto (más bajo) -->
                <div style="position: absolute; bottom: 0; left: 0; right: 0; padding: 10px 8px; text-align: center;">
                  <h3 style="font-size: 14px; font-weight: 900; color: white; margin: 0; line-height: 1.1; letter-spacing: 0.2px; text-shadow: 0 2px 4px rgba(0,0,0,0.8); text-transform: uppercase;">${cat.title}</h3>
                </div>
              </div>
            `;
  }).join('')}
        </div>
      </div>

      <!-- SUBVIEWS (Hidden by default) -->
      ${subviewsHtml}

    </div>
  `;
}
