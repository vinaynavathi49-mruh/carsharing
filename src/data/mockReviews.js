export const MOCK_REVIEWS = [
  {
    id: "rev-1",
    carId: "car-1",
    authorName: "Kabir Mehta",
    authorAvatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80",
    rating: 5,
    date: "August 18, 2026",
    tripType: "Weekend Getaway to Coorg",
    comment: "Renting Vikram's 911 was the highlight of our vacation. The car was cleaner than showroom delivery, and the PDK gearbox is an absolute marvel. Smooth pickup and drop-off process."
  },
  {
    id: "rev-2",
    carId: "car-1",
    authorName: "Priyanka Nambiar",
    authorAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80",
    rating: 5,
    date: "July 29, 2026",
    tripType: "Business Event",
    comment: "Flawless experience from start to finish. Arrived at the tech summit in style. Vikram is a true gentleman and an exceptional Superhost!"
  },
  {
    id: "rev-3",
    carId: "car-2",
    authorName: "Aditya Singhania",
    authorAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
    rating: 5,
    date: "August 12, 2026",
    tripType: "Sea Link Coastal Drive",
    comment: "The M4 Competition in Isle of Man green looks unreal in person. That twin-turbo engine pulls like a train. Seamless handover at BKC."
  },
  {
    id: "rev-4",
    carId: "car-8",
    authorName: "Siddharth Sen",
    authorAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80",
    rating: 5,
    date: "August 22, 2026",
    tripType: "Goa Beach Exploration",
    comment: "The 5-door Thar Roxx was perfect for our group of 4. Panoramic roof open during sunset drives in Vagator was magical. Highly recommended!"
  }
];

export const MOCK_NOTIFICATIONS = [
  {
    id: "notif-1",
    title: "Booking Confirmed #DS-BK-9824",
    message: "Your reservation for Porsche 911 Carrera S (Sept 2 - Sept 5) has been confirmed by Host Vikramaditya.",
    time: "2 hours ago",
    read: false,
    type: "booking",
    link: "/guest/bookings"
  },
  {
    id: "notif-2",
    title: "Special Weekend Offer",
    message: "Enjoy 15% off EV bookings in Delhi NCR with code ELEC15 this weekend.",
    time: "1 day ago",
    read: false,
    type: "promo",
    link: "/explore?category=Electric"
  },
  {
    id: "notif-3",
    title: "Trip Completed & Reviewed",
    message: "Thank you for renting with Ananya! Your review has been published.",
    time: "2 weeks ago",
    read: true,
    type: "system",
    link: "/guest/bookings"
  }
];
