import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import L from 'leaflet'
import { formatCurrency } from '../data/seedData'

export default function SpaceMap({
  spaces = [],
  selectedId = null,
  onSelectSpace,
  height = '480px',
  zoom = 12,
  center = [13.045, 80.225],
}) {
  const containerRef = useRef(null)
  const mapRef = useRef(null)
  const markersLayerRef = useRef(null)
  const navigate = useNavigate()

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return

    const map = L.map(containerRef.current, {
      center,
      zoom,
      scrollWheelZoom: true,
    })

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 19,
    }).addTo(map)

    markersLayerRef.current = L.layerGroup().addTo(map)
    mapRef.current = map

    return () => {
      map.remove()
      mapRef.current = null
      markersLayerRef.current = null
    }
  }, [])

  useEffect(() => {
    const map = mapRef.current
    const layer = markersLayerRef.current
    if (!map || !layer) return

    layer.clearLayers()

    spaces.forEach((space) => {
      if (typeof space.latitude !== 'number' || typeof space.longitude !== 'number') return

      const isSelected = selectedId === space._id
      const icon = L.divIcon({
        className: 'custom-ss-divicon',
        html: `<div class="ss-marker ${isSelected ? 'selected' : ''}">${formatCurrency(space.pricePerHour)}/h</div>`,
        iconSize: [70, 32],
        iconAnchor: [35, 16],
      })

      const marker = L.marker([space.latitude, space.longitude], { icon })

      const popupHtml = `
        <div style="font-family: Inter, system-ui, sans-serif; width: 250px;">
          <div style="position: relative; height: 112px; overflow: hidden; background: #0b1f3a;">
            <img src="${space.images?.[0] || ''}" alt="${space.name}" style="width:100%; height:100%; object-fit:cover;" />
            <span style="position:absolute; top:8px; left:8px; background:rgba(11,31,58,0.88); color:#fff; font-size:10px; font-weight:700; padding:3px 8px; border-radius:999px;">
              ${space.category || 'Study Room'}
            </span>
          </div>
          <div style="padding:12px;">
            <div style="font-weight:800; font-size:14px; color:#0b1f3a; line-height:1.25;">${space.name}</div>
            <div style="font-size:11px; color:#64748b; margin-top:4px; line-height:1.35;">${space.address}</div>
            <div style="display:flex; justify-content:space-between; align-items:center; margin-top:10px; font-size:12px;">
              <span style="font-weight:800; color:#6d28d9;">${formatCurrency(space.pricePerHour)}/hr</span>
              <span style="font-weight:700; color:${space.availableSeats > 0 ? '#059669' : '#e11d48'};">
                ${space.availableSeats > 0 ? `${space.availableSeats} seats open` : 'Full'}
              </span>
            </div>
            <button data-space-id="${space._id}" class="ss-popup-btn" style="margin-top:10px; width:100%; border:none; border-radius:10px; padding:8px 12px; background:linear-gradient(90deg, #0b1f3a, #6d28d9); color:#fff; font-weight:700; font-size:12px; cursor:pointer;">
              View Details →
            </button>
          </div>
        </div>
      `

      marker.bindPopup(popupHtml, { className: 'studyspace-popup', closeButton: true })

      marker.on('click', () => {
        onSelectSpace?.(space)
      })

      marker.on('popupopen', (e) => {
        const btn = e.popup.getElement()?.querySelector('.ss-popup-btn')
        if (btn) {
          btn.onclick = () => navigate(`/spaces/${space._id}`)
        }
      })

      marker.addTo(layer)
    })

    if (selectedId) {
      const target = spaces.find((s) => s._id === selectedId)
      if (target) {
        map.flyTo([target.latitude, target.longitude], 14, { duration: 0.7 })
      }
    } else if (spaces.length === 1) {
      map.setView([spaces[0].latitude, spaces[0].longitude], 14)
    } else if (spaces.length > 1) {
      const bounds = L.latLngBounds(spaces.map((s) => [s.latitude, s.longitude]))
      map.fitBounds(bounds, { padding: [45, 45], maxZoom: 13 })
    }
  }, [spaces, selectedId, navigate, onSelectSpace])

  return (
    <div
      ref={containerRef}
      style={{ height }}
      className="w-full overflow-hidden rounded-3xl border border-slate-200 bg-slate-100 shadow-inner"
      aria-label="Interactive OpenStreetMap showing study spaces"
    />
  )
}
