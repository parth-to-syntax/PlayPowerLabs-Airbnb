import React, { useEffect, useRef } from 'react';
import './AmenitiesModal.css';
import {
  HairdryerIcon, CleaningProductsIcon, ShampooIcon, HotWaterIcon, ShowerGelIcon,
  WashingMachineIcon, HangersIcon, BedLinenIcon, RoomDarkeningBlindsIcon, IronIcon, ClothesStorageIcon, CotIcon,
  TVIcon,
  AirConditioningIcon, CeilingFanIcon,
  SecurityCamerasIcon, CarbonMonoxideIcon, SmokeAlarmIcon,
  WifiIcon, WorkspaceIcon,
  KitchenIcon, FridgeIcon, FreezerIcon, MicrowaveIcon, CookingBasicsIcon, CrockeryIcon, KettleIcon, CoffeeIcon, WineGlassesIcon, ToasterIcon, BlenderIcon, CookerIcon,
  PrivateEntranceIcon,
  PatioBalconyIcon, OutdoorDiningIcon,
  FreeParkingIcon, PoolIcon, HotTubIcon, GymIcon,
  PetsAllowedIcon, CleaningAvailableIcon, LongTermStaysIcon, SelfCheckInIcon
} from './icons/AmenitiesIcons';

export default function AmenitiesModal({ onClose }) {
  const modalRef = useRef(null);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  const amenitiesData = [
    {
      title: "Bathroom",
      items: [
        { name: "Hairdryer", icon: <HairdryerIcon /> },
        { name: "Cleaning products", icon: <CleaningProductsIcon /> },
        { name: "Shampoo", icon: <ShampooIcon /> },
        { name: "Hot water", icon: <HotWaterIcon /> },
        { name: "Shower gel", icon: <ShowerGelIcon /> }
      ]
    },
    {
      title: "Bedroom and laundry",
      items: [
        { name: "Washing machine", icon: <WashingMachineIcon /> },
        { name: "Hangers", icon: <HangersIcon /> },
        { name: "Bed linen", icon: <BedLinenIcon /> },
        { name: "Room-darkening blinds", icon: <RoomDarkeningBlindsIcon /> },
        { name: "Iron", icon: <IronIcon /> },
        { name: "Clothes storage", icon: <ClothesStorageIcon /> },
        { name: "Cot", icon: <CotIcon /> }
      ]
    },
    {
      title: "Entertainment",
      items: [
        { name: "TV", icon: <TVIcon /> }
      ]
    },
    {
      title: "Family",
      items: [
        { name: "Cot", icon: <CotIcon /> }
      ]
    },
    {
      title: "Heating and cooling",
      items: [
        { name: "Air conditioning", icon: <AirConditioningIcon /> },
        { name: "Ceiling fan", icon: <CeilingFanIcon /> }
      ]
    },
    {
      title: "Home safety",
      items: [
        { name: "Exterior security cameras on property", icon: <SecurityCamerasIcon /> },
        { name: "Carbon monoxide alarm", icon: <CarbonMonoxideIcon /> },
        { name: "Smoke alarm", icon: <SmokeAlarmIcon /> }
      ]
    },
    {
      title: "Internet and office",
      items: [
        { name: "Wifi", icon: <WifiIcon /> },
        { name: "Dedicated workspace", icon: <WorkspaceIcon /> }
      ]
    },
    {
      title: "Kitchen and dining",
      items: [
        { name: "Kitchen", icon: <KitchenIcon /> },
        { name: "Fridge", icon: <FridgeIcon /> },
        { name: "Freezer", icon: <FreezerIcon /> },
        { name: "Microwave", icon: <MicrowaveIcon /> },
        { name: "Cooking basics", icon: <CookingBasicsIcon /> },
        { name: "Crockery and cutlery", icon: <CrockeryIcon /> },
        { name: "Kettle", icon: <KettleIcon /> },
        { name: "Coffee", icon: <CoffeeIcon /> },
        { name: "Wine glasses", icon: <WineGlassesIcon /> },
        { name: "Toaster", icon: <ToasterIcon /> },
        { name: "Blender", icon: <BlenderIcon /> },
        { name: "Cooker", icon: <CookerIcon /> }
      ]
    },
    {
      title: "Location features",
      items: [
        { name: "Private entrance", icon: <PrivateEntranceIcon /> }
      ]
    },
    {
      title: "Outdoor",
      items: [
        { name: "Patio or balcony", icon: <PatioBalconyIcon /> },
        { name: "Outdoor dining area", icon: <OutdoorDiningIcon /> }
      ]
    },
    {
      title: "Parking and facilities",
      items: [
        { name: "Free parking on premises", icon: <FreeParkingIcon /> },
        { name: "Pool", icon: <PoolIcon /> },
        { name: "Hot tub", icon: <HotTubIcon /> },
        { name: "Gym", icon: <GymIcon /> }
      ]
    },
    {
      title: "Services",
      items: [
        { name: "Pets allowed", icon: <PetsAllowedIcon /> },
        { name: "Cleaning available during stay", icon: <CleaningAvailableIcon /> },
        { name: "Long-term stays allowed", icon: <LongTermStaysIcon /> },
        { name: "Self check-in", icon: <SelfCheckInIcon /> }
      ]
    }
  ];

  return (
    <div className="amenities-modal-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="amenities-modal-title">
      <div className="amenities-modal-content" onClick={e => e.stopPropagation()} ref={modalRef}>
        <header className="amenities-modal-header">
          <button type="button" className="amenities-close-btn" onClick={onClose} aria-label="Close amenities">
            <svg viewBox="0 0 32 32" className="close-icon-small" aria-hidden="true">
              <path d="m6 6 20 20M26 6 6 26" stroke="currentColor" strokeWidth="3" fill="none" strokeLinecap="round" />
            </svg>
          </button>
        </header>

        <div className="amenities-modal-body">
          <h2 id="amenities-modal-title" className="amenities-main-title">What this place offers</h2>
          
          <div className="amenities-list-container">
            {amenitiesData.map((category, idx) => (
              <div key={idx} className="amenities-category-group">
                <h3 className="amenities-category-title">{category.title}</h3>
                <ul className="amenities-items-list">
                  {category.items.map((item, i) => (
                    <li key={i} className="amenity-list-item">
                      <div className="amenity-icon-wrapper">{item.icon}</div>
                      <span className="amenity-item-name">{item.name}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
