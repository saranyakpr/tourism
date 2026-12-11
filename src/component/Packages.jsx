import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router-dom";
import Homenavbar from "../component/Homenavbar";

const commonTravelDetails = {
  pickupPoints: [
    "Tenkasi",
    "Sengottai",
    "Tirunelveli",
    "Madurai Airport",
    "Tuticorin Airport"
  ]
};

const pickupPointImages = [
  {
    id: "tenkasi",
    name: "Tenkasi Railway Station",
    location: "Tenkasi Junction, Tamil Nadu",
    image: "/station.jpg"
  },
  {
    id: "sengottai",
    name: "Sengottai Railway Station",
    location: "Sengottai, Tamil Nadu",
    image: "/sengottai.jpg"
  },
  {
    id: "tirunelveli",
    name: "Tirunelveli Railway Station",
    location: "Tirunelveli, Tamil Nadu",
    image: "/thiru.jpg"
  },
  {
    id: "tuticorin",
    name: "Tuticorin Airport",
    location: "Thoothukudi, Tamil Nadu",
    image: "/thuthukudi.jpg"
  },
  {
    id: "madurai",
    name: "Madurai Bus Stand",
    location: "Madurai, Tamil Nadu",
    image: "/bus2.jpg"
  },
  {
    id: "tenkasi-bus",
    name: "Tenkasi Bus Stand",
    location: "Tenkasi, Tamil Nadu",
    image: "/bus3.png"
  },
  {
    id: "thirunelveli-bus",
    name: "Thirunelveli Bus Stand",
    location: "Thirunelveli, Tamil Nadu",
    image: "/bus1.jpg"
  }
];

const packages = [
  {
    id: 1,
    name: "Courtallam Waterfall Escape",
    ...commonTravelDetails,
    category: "Waterfalls",
    tag: "BEST SELLER",
    duration: "1 Day",
    price: 1299,
    location: "Courtallam",
    image: "/newfall.webp",
    gallery: ["fall2.webp", "fivefalls.webp", "newfall.webp"],
    description:
      "Enjoy a refreshing Courtallam trip with pickup, hotel fresh-up, breakfast and visits to the region's famous waterfalls.",
    highlights: [
      "Main Falls",
      "Five Falls",
      "Old Courtallam",
      "Local Markets"
    ],
    itinerary: [
      ["06:30 AM", "Pickup from the selected pickup point"],
      ["07:15 AM", "Reach the hotel and fresh-up"],
      ["08:00 AM", "Breakfast provided at the hotel"],
      ["09:00 AM", "Proceed to Courtallam Main Falls"],
      ["11:00 AM", "Visit Five Falls and enjoy the surroundings"],
      ["01:00 PM", "Lunch break (traveller's own expense)"],
      ["02:30 PM", "Visit Old Courtallam Falls, subject to access"],
      ["04:30 PM", "Visit Local Markets And Shopping Areas"],
      ["7:00 PM", "Return journey and drop-off"]
    ]
  },
  {
    id: 2,
    name: "Western Ghats Adventure",
    ...commonTravelDetails,
    category: "Nature",
    tag: "NATURE LOVER",
    duration: "2 Days",
    price: 3499,
    location: "Shenkottai",
    image: "/ghats2.webp",
    gallery: ["hid1.webp", "ghats2.webp", "ghats1.png"],
    description:
      "Experience the beauty of the Western Ghats with hotel fresh-up, breakfast, scenic drives and peaceful nature destinations.",
    highlights: [
      "Mountain Views",
      "Gundar Dam",
      "Adavinainar Dam",
      "Thrill Park"
    ],
    itinerary: [
      ["DAY 1 · 06:30 AM", "Pickup from the selected pickup point"],
      ["DAY 1 · 07:15 AM", "Hotel arrival and fresh-up"],
      ["DAY 1 · 08:00 AM", "Breakfast provided at the hotel"],
      ["DAY 1 · 09:00 AM", "Start the Western Ghats sightseeing trip"],
      ["DAY 1 · 11:00 AM", "Explore Gundar Dam surroundings"],
      ["DAY 1 · 01:00 PM", "Lunch break (traveller's own expense)"],
      ["DAY 1 · 03:00 PM", "Enjoy mountain views and photography"],
      ["DAY 1 · 05:00 PM", "Shopping At South Massi Street"],
      ["DAY 1 · 08:00 PM", "Return To The Hotel"],
      ["DAY 2 · 08:00 AM", "Breakfast at the hotel"],
      ["DAY 2 · 09:00 AM", "Visit Adavinainar Dam surroundings"],
      ["DAY 2 · 12:30 PM", "Explore scenic viewpoints"],
      ["DAY 2 · 01:30 PM", "Lunch break (traveller's own expense)"],
      ["DAY 2 · 03:00 PM", "Go To Thrill Park"],
      ["DAY 2 · 06:00 PM", "Return journey and drop-off"]
    ]
  },
  {
    id: 3,
    name: "Sacred Temple Trail",
    ...commonTravelDetails,
    category: "Temples",
    tag: "CULTURAL PICK",
    duration: "1 Day",
    price: 1599,
    location: "Tenkasi",
    image: "/newtemp1.webp",
    gallery: ["newtemp.jpg", "newtemp1.webp", "newtemp2.avif"],
    description:
      "Discover Tenkasi's spiritual heritage with convenient pickup, hotel fresh-up, breakfast and visits to famous temples.",
    highlights: [
      "Kasi Viswanathar Temple",
      "Kuttralanathar Temple",
      "Temple Heritage",
      "Chitra Sabha Area"
    ],
    itinerary: [
      ["06:30 AM", "Pickup from the selected pickup point"],
      ["07:15 AM", "Reach the hotel and fresh-up"],
      ["08:00 AM", "Breakfast provided at the hotel"],
      ["09:00 AM", "Visit Kasi Viswanathar Temple"],
      ["11:00 AM", "Explore nearby heritage streets"],
      ["01:00 PM", "Lunch break (traveller's own expense)"],
      ["02:00 PM", "Visit Kuttralanathar Temple"],
      ["03:30 PM", "Explore Chitra Sabha area, subject to visiting hours"],
      ["07:00 PM", "Return journey and drop-off"]
    ]
  }
];

const money = (price) => "₹" + price.toLocaleString("en-IN");

export default function Tourpackages() {
  const [selected, setSelected] = useState(null);
  const [saved, setSaved] = useState([]);

  // Modal open aagumbothu background scroll stop aagum.
  useEffect(() => {
    if (selected) {
      document.body.style.overflow = "hidden";
      document.documentElement.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
    };
  }, [selected]);

  // Escape key press pannina modal close aagum.
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setSelected(null);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const openPackage = (item) => {
    setSelected(item);
  };

  const closePackage = () => {
    setSelected(null);
  };

  const toggleSaved = (id) => {
    setSaved((old) =>
      old.includes(id)
        ? old.filter((item) => item !== id)
        : [...old, id]
    );
  };

  const scrollToPickup = (id) => {
    document.getElementById(`pickup-${id}`)?.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: "center"
    });
  };

  return (
    <>
      <Homenavbar />

      <main className="tp-page min-h-screen overflow-hidden bg-[#f7f8f1] text-[#1d3b2b]">
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Playfair+Display:wght@500;600;700;800&display=swap');

          .tp-page {
            font-family: 'DM Sans', sans-serif;
          }

          .tp-heading {
            font-family: 'Playfair Display', serif;
          }

          .tp-animate {
            animation: tpAppear .8s ease both;
          }

          .tp-card-image {
            transition: transform .8s cubic-bezier(.2,.7,.2,1);
          }

          .tp-card:hover .tp-card-image {
            transform: scale(1.09);
          }

          .tp-card {
            transition: transform .4s ease, box-shadow .4s ease;
          }

          .tp-card:hover {
            transform: translateY(-9px);
            box-shadow: 0 25px 55px rgba(26,65,42,.14);
          }

          .tp-button {
            transition: all .3s ease;
          }

          .tp-button:hover {
            transform: translateY(-3px);
          }

          .tp-modal {
            animation: tpModal .3s ease both;
          }

          .tp-gallery-image {
            cursor: pointer;
            animation: galleryFloat 3s ease-in-out infinite;
            transition: box-shadow .4s ease;
          }

          .tp-gallery-float-2 {
            animation-delay: .5s;
          }

          .tp-gallery-float-3 {
            animation-delay: 1s;
          }

          .tp-gallery-image:hover {
            box-shadow: 0 18px 30px rgba(33,75,52,.2);
          }

          @keyframes tpAppear {
            from {
              opacity: 0;
              transform: translateY(28px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          @keyframes tpModal {
            from {
              opacity: 0;
              transform: translateY(20px) scale(.98);
            }
            to {
              opacity: 1;
              transform: translateY(0) scale(1);
            }
          }

          @keyframes galleryFloat {
            0%,100% {
              transform: translateY(0);
            }
            50% {
              transform: translateY(-10px);
            }
          }

          @media (prefers-reduced-motion: reduce) {
            .tp-page *, .tp-page *::before, .tp-page *::after {
              animation: none !important;
              transition: none !important;
            }
          }
        `}</style>

        {/* CHOOSE YOUR JOURNEY SECTION */}
        <section
          id="tp-packages"
          className="min-h-screen scroll-mt-20 bg-[#edf3e8] py-24"
        >
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">

            {/* CENTER HEADING + SEE MORE BUTTON */}
            <div className="tp-animate relative flex flex-col items-center justify-center text-center">

              <p className="text-xs font-extrabold uppercase tracking-[.25em] text-[#829b70]">
                Made for your next adventure
              </p>

              <h2 className="tp-heading mt-4 text-4xl text-[#1d422e] sm:text-5xl">
                Choose your{" "}
                <span className="italic text-[#829b70]">
                  journey.
                </span>
              </h2>

              <p className="mt-4 max-w-xl text-sm leading-7 text-[#718174]">
                Find your perfect escape from our handpicked travel experiences.
              </p>

{/* Desktop See More */}
<Link
  to="/tour-packages"
  className="tp-button absolute right-0 top-1/2 hidden -translate-y-1/2 rounded-full bg-[#214b34] px-7 py-3.5 text-sm font-extrabold text-white shadow-md hover:bg-[#315b42] lg:inline-flex"
>
  See More →
</Link>

{/* Mobile See More */}
<Link
  to="/tour-packages"
  className="tp-button mt-5 inline-flex rounded-full bg-[#214b34] px-7 py-3.5 text-sm font-extrabold text-white shadow-md hover:bg-[#315b42] lg:hidden"
>
  See More →
</Link>
            </div>

            {/* PACKAGE CARDS */}
            <div className="mt-12 grid gap-7 sm:grid-cols-2 xl:grid-cols-3">
              {packages.map((item, index) => (
                <article
                  key={item.id}
                  className="tp-card overflow-hidden rounded-[1.7rem] border border-[#dce6d7] bg-white shadow-[0_12px_40px_rgba(33,75,52,.06)]"
                  style={{
                    animation: `tpAppear .7s ease ${index * 100}ms both`
                  }}
                >
                  <div className="group relative h-64 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      loading="lazy"
                      className="tp-card-image h-full w-full object-cover"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/10" />

                    <span className="absolute left-5 top-5 rounded-full bg-[#d5edb7] px-3 py-2 text-[10px] font-extrabold tracking-wider text-[#214b34]">
                      {item.tag}
                    </span>

                    <button
                      type="button"
                      onClick={() => toggleSaved(item.id)}
                      aria-label="Save package"
                      className="absolute right-5 top-5 grid h-10 w-10 place-items-center rounded-full border border-white/50 bg-black/20 text-xl text-white backdrop-blur"
                    >
                      {saved.includes(item.id) ? "♥" : "♡"}
                    </button>

                    <div className="absolute bottom-5 left-5 text-white">
                      <p className="text-xs text-white/75">
                        {item.location}
                      </p>

                      <h3 className="tp-heading mt-1 text-2xl font-bold">
                        {item.name}
                      </h3>
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-semibold text-[#89958a]">
                      <span>◷ {item.duration}</span>
                      <span>♧ {item.category}</span>
                    </div>

                    <p className="mt-5 min-h-[66px] text-sm leading-6 text-[#758276]">
                      {item.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {item.highlights.slice(0, 2).map((highlight) => (
                        <span
                          key={highlight}
                          className="rounded-full bg-[#f0f5eb] px-3 py-2 text-[10px] font-bold text-[#627965]"
                        >
                          {highlight}
                        </span>
                      ))}
                    </div>

                    <div className="mt-6 flex items-end justify-between border-t border-[#edf1e9] pt-5">
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-wider text-[#9aa79b]">
                          Starting price / person
                        </p>

                        <p className="mt-1 text-2xl font-extrabold text-[#214b34]">
                          {money(item.price)}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => openPackage(item)}
                        className="tp-button rounded-full bg-[#214b34] px-5 py-3 text-xs font-extrabold text-white"
                      >
                        Explore ↗
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>


        
        {/* PACKAGE DETAILS MODAL */}
        {selected &&
          createPortal(
            (
              <div
                className="fixed inset-0 z-[99999] flex items-center justify-center overflow-hidden bg-[#071b12]/80 px-3 py-4 backdrop-blur-sm sm:px-6"
                onMouseDown={(e) => {
                  if (e.target === e.currentTarget) closePackage();
                }}
              >
                {/* FIXED X BUTTON */}
               <button
    type="button"
    onClick={closePackage}
    aria-label="Close details"
    className="absolute right-4 top-4 z-[100000] flex h-12 w-12 items-center justify-center rounded-full border-2 border-white/70 bg-[#071b12] text-3xl font-bold leading-none text-white shadow-xl transition duration-300 hover:scale-110 hover:bg-[#315b42] sm:right-6 sm:top-6"
  >
    ×
  </button>

                {/* MODAL CONTAINER */}
                <div
  role="dialog"
  aria-modal="true"
  aria-label={`${selected.name} package details`}
  className="tp-modal relative h-[92vh] w-full max-w-5xl overflow-hidden rounded-[1.7rem] bg-[#fbfcf9] shadow-2xl"
>
                  {/* SCROLLABLE CONTENT */}
                    <div className="h-full overflow-y-auto overscroll-contain">

                    {/* MODAL HERO */}
                    <div className="relative h-60 sm:h-80">
                      <img
                        src={selected.image}
                        alt={selected.name}
                        className="h-full w-full object-cover"
                      />

                      <div className="absolute inset-0 z-0 bg-gradient-to-t from-[#071b12]/90 via-black/20 to-black/10" />

                      {/* X BUTTON REMOVED HERE - FIXED BUTTON IS OUTSIDE */}

                      <div className="absolute bottom-7 left-6 right-6 text-white sm:left-9">
                        <span className="inline-block rounded-full bg-[#d5edb7] px-4 py-2 text-[10px] font-extrabold uppercase tracking-widest text-[#214b34]">
                          {selected.tag}
                        </span>

                        <p className="mt-4 text-xs font-bold uppercase tracking-[.2em] text-white/75">
                          {selected.category} · {selected.duration}
                        </p>

                        <h3 className="tp-heading mt-2 text-3xl font-bold sm:text-5xl">
                          {selected.name}
                        </h3>

                        <p className="mt-3 text-sm text-white/80">
                          📍 {selected.location}
                        </p>
                      </div>
                    </div>

                    {/* MAIN CONTENT */}
                    <div className="grid gap-9 p-5 sm:p-8 lg:grid-cols-[1fr_280px]">
                      <div className="min-w-0">

                        {/* PACKAGE OVERVIEW */}
                        <section className="mt-8 overflow-hidden rounded-3xl border border-[#e3eadc] bg-gradient-to-br from-[#f8faf3] via-white to-[#edf4e8] p-6 shadow-sm sm:p-8">
                          <div className="text-center">
                            <span className="inline-block rounded-full bg-[#e8f0e3] px-4 py-2 text-[10px] font-extrabold uppercase tracking-[.22em] text-[#64835b]">
                              Discover this journey
                            </span>

                            <h4 className="tp-heading mt-4 text-3xl font-bold text-[#214b34]">
                              Your Journey, Beautifully Planned
                            </h4>

                            <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-[#718174]">
                              {selected.description}
                            </p>
                          </div>

                          <div className="mx-auto mt-8 grid max-w-xl grid-cols-2 gap-4">
                            <div className="group rounded-2xl border border-[#e1e9dc] bg-white p-5 text-center shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-lg">
                              <div className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-[#edf3e8] text-2xl text-[#64835b] transition-transform duration-500 group-hover:rotate-12">
                                ◷
                              </div>

                              <p className="mt-3 text-[10px] font-bold uppercase tracking-widest text-[#9aa79b]">
                                Duration
                              </p>

                              <p className="mt-2 text-sm font-extrabold text-[#315d3e]">
                                {selected.duration}
                              </p>
                            </div>

                            <div className="group rounded-2xl border border-[#e1e9dc] bg-white p-5 text-center shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-lg">
                              <div className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-[#edf3e8] text-2xl text-[#64835b] transition-transform duration-500 group-hover:rotate-12">
                                ⌖
                              </div>

                              <p className="mt-3 text-[10px] font-bold uppercase tracking-widest text-[#9aa79b]">
                                Destination
                              </p>

                              <p className="mt-2 text-sm font-extrabold text-[#315d3e]">
                                {selected.location}
                              </p>
                            </div>
                          </div>

                          <div className="my-9 flex items-center gap-4">
                            <div className="h-px flex-1 bg-[#dce7d5]" />
                            <span className="text-xl text-[#829b70]">✦</span>
                            <div className="h-px flex-1 bg-[#dce7d5]" />
                          </div>

                          <div>
                            <div className="text-center">
                              <p className="text-[10px] font-extrabold uppercase tracking-[.22em] text-[#91a47f]">
                                Little moments, lasting memories
                              </p>

                              <h4 className="tp-heading mt-2 text-2xl font-bold text-[#214b34]">
                                Experience Highlights
                              </h4>

                              <p className="mt-2 text-xs text-[#829183]">
                                Explore what makes this trip special
                              </p>
                            </div>

                            <div className="mt-6 grid gap-3 sm:grid-cols-2">
                              {(selected.highlights || []).map((item, index) => (
                                <div
                                  key={`${item}-${index}`}
                                  style={{ animationDelay: `${index * 100}ms` }}
                                  className="group flex items-center gap-4 rounded-2xl border border-[#e1e9dc] bg-white/90 p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#9aaf8d] hover:shadow-md"
                                >
                                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#edf3e8] text-xs font-extrabold text-[#64835b] transition-all duration-300 group-hover:bg-[#315d3e] group-hover:text-white">
                                    {String(index + 1).padStart(2, "0")}
                                  </span>

                                  <span className="text-sm font-semibold leading-6 text-[#557354]">
                                    {item}
                                  </span>
                                </div>
                              ))}
                            </div>

                            {(!selected.highlights || selected.highlights.length === 0) && (
                              <p className="mt-5 text-center text-sm text-[#829183]">
                                More exciting experiences coming soon!
                              </p>
                            )}
                          </div>
                        </section>

                        {/* PHOTO GALLERY */}
                        <section className="mt-10">
                          <p className="text-[10px] font-extrabold uppercase tracking-[.22em] text-[#91a47f]">
                            Explore the destination
                          </p>

                          <h4 className="tp-heading mt-2 text-2xl text-[#214b34]">
                            Destination Gallery
                          </h4>

                          <div className="mt-5 grid grid-cols-2 gap-5 sm:grid-cols-3">
                            {(selected.gallery || [selected.image]).map((photo, index) => (
                              <img
                                key={index}
                                src={photo.startsWith("/") ? photo : `/${photo}`}
                                alt={`${selected.name} view ${index + 1}`}
                                className={`tp-gallery-image tp-gallery-float-${index + 1} h-36 w-full rounded-xl object-cover`}
                              />
                            ))}
                          </div>
                        </section>

                        {/* ITINERARY */}
                        <section className="mt-10">
                          <p className="text-[10px] font-extrabold uppercase tracking-[.22em] text-[#91a47f]">
                            Your journey, step by step
                          </p>

                          <h4 className="tp-heading mt-2 text-2xl text-[#214b34]">
                            Your itinerary
                          </h4>

                          <div className="relative mt-6 space-y-6">
                            <div className="absolute bottom-3 left-[15px] top-3 w-px bg-[#dce8d4]" />

                            {selected.itinerary.map(([time, activity], index) => (
                              <div key={`${time}-${index}`} className="relative flex gap-4">
                                <span className="relative z-10 grid h-8 w-8 shrink-0 place-items-center rounded-full border-4 border-[#fbfcf9] bg-[#dcebd0] text-[10px] font-extrabold text-[#315d3e]">
                                  {index + 1}
                                </span>

                                <div className="flex-1 rounded-xl border border-[#e7ede2] bg-white p-4">
                                  <p className="text-xs font-extrabold text-[#78946b]">
                                    {time}
                                  </p>

                                  <p className="mt-1 text-sm leading-6 text-[#637467]">
                                    {activity}
                                  </p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </section>

                        {/* TRAVEL ARRANGEMENTS */}
                        <section className="mt-10">
                          <p className="text-[10px] font-extrabold uppercase tracking-[.22em] text-[#91a47f]">
                            Plan your travel
                          </p>

                          <h4 className="tp-heading mt-2 text-2xl text-[#214b34]">
                            Travel Arrangements
                          </h4>

                          <p className="mt-3 text-sm leading-7 text-[#718174]">
                            Choose your convenient pickup location for a comfortable journey.
                          </p>

                          <div
                            id="pickup-image-slider"
                            className="mt-5 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-5"
                            style={{ scrollbarWidth: "thin" }}
                          >
                            {pickupPointImages.map((point) => (
                              <div
                                key={point.id}
                                id={`pickup-${point.id}`}
                                className="w-[320px] min-w-[280px] shrink-0 snap-center overflow-hidden rounded-2xl border border-[#e1e9dc] bg-white shadow-md"
                              >
                                <img
                                  src={point.image}
                                  alt={point.name}
                                  className="h-48 w-full object-cover"
                                  onError={(e) => {
                                    e.currentTarget.src = "";
                                  }}
                                />

                                <div className="p-4">
                                  <h5 className="font-bold text-[#426449]">
                                    {point.name}
                                  </h5>

                                  <p className="mt-2 text-sm text-[#849184]">
                                    {point.location}
                                  </p>
                                </div>
                              </div>
                            ))}
                          </div>

                          <div className="mt-5 rounded-xl border border-[#e5ecdf] bg-white p-5">
                            <h5 className="font-bold text-[#426449]">
                              Available Pickup Points
                            </h5>

                            <div className="mt-4 flex flex-wrap gap-2">
                              {pickupPointImages.map((point) => (
                                <button
                                  key={point.id}
                                  type="button"
                                  onClick={() => scrollToPickup(point.id)}
                                  className="rounded-full bg-[#edf3e8] px-4 py-3 text-xs font-semibold text-[#557354] transition duration-300 hover:bg-[#214b34] hover:text-white"
                                >
                                  {point.name}
                                </button>
                              ))}
                            </div>
                          </div>
                        </section>

                        {/* TRAVEL TIPS */}
                        <section className="mt-10">
                          <p className="text-[10px] font-extrabold uppercase tracking-[.22em] text-[#91a47f]">
                            Prepare for your adventure
                          </p>

                          <h4 className="tp-heading mt-2 text-2xl text-[#214b34]">
                            Travel tips & essentials
                          </h4>

                          <div className="mt-5 grid gap-3 sm:grid-cols-2">
                            {[
                              ["🎒", "Carry essentials", "Water bottle, personal medicines and a small backpack."],
                              ["👟", "Comfortable footwear", "Choose suitable footwear for walking and uneven paths."],
                              ["👕", "Extra clothing", "Carry an extra set of clothes for outdoor and waterfall visits."],
                              ["📷", "Capture memories", "Bring your camera or phone with enough battery."],
                              ["🌦️", "Check the weather", "Check local weather and destination access before travelling."],
                              ["🧴", "Personal care", "Carry sunscreen, towels and other personal essentials."]
                            ].map(([icon, title, description]) => (
                              <div key={title} className="flex gap-3 rounded-xl border border-[#e5ecdf] bg-white p-4">
                                <span className="text-2xl">{icon}</span>

                                <div>
                                  <h5 className="text-sm font-bold text-[#426449]">
                                    {title}
                                  </h5>

                                  <p className="mt-1 text-xs leading-6 text-[#849184]">
                                    {description}
                                  </p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </section>

                        {/* IMPORTANT INFORMATION */}
                        <section className="mt-10 rounded-2xl bg-[#214b34] p-6 text-white">
                          <p className="text-[10px] font-extrabold uppercase tracking-[.2em] text-[#cce8a7]">
                            Before you set off
                          </p>

                          <h4 className="tp-heading mt-2 text-2xl">
                            Important travel information
                          </h4>

                          <ul className="mt-5 space-y-3 text-sm leading-7 text-white/75">
                            <li>✦ Follow local instructions and destination safety rules.</li>
                            <li>✦ Waterfall access and bathing permissions may change depending on weather and official restrictions.</li>
                            <li>✦ Respect temples, local customs and protected natural areas.</li>
                            <li>✦ Keep the surroundings clean and avoid littering.</li>
                            <li>✦ Confirm the final itinerary, transport and ticket details before payment.</li>
                          </ul>
                        </section>

                        {/* FAQ */}
                        <section className="mt-10">
                          <p className="text-[10px] font-extrabold uppercase tracking-[.22em] text-[#91a47f]">
                            Need to know?
                          </p>

                          <h4 className="tp-heading mt-2 text-2xl text-[#214b34]">
                            Frequently asked questions
                          </h4>

                          <div className="mt-5 space-y-3">
                            {[
                              [
                                "Can I customise this package?",
                                "Yes. You can send an enquiry with your preferred date, group size and travel requirements to discuss a customised plan."
                              ],
                              [
                                "Are meals and transport included?",
                                "They are not automatically included. Please confirm the final package inclusions before booking."
                              ],
                              [
                                "Can children and families join?",
                                "Suitability depends on the selected destinations and local safety conditions. Please mention the ages of children in your enquiry."
                              ],
                              [
                                "What happens if a destination is closed?",
                                "Access may change due to weather or official restrictions. Confirm available alternatives with the trip organiser."
                              ],
                              [
                                "How can I confirm my trip?",
                                "Submit the enquiry form with your contact details and preferred date. Confirm the final price and booking terms before making payment."
                              ]
                            ].map(([question, answer]) => (
                              <details
                                key={question}
                                className="group rounded-xl border border-[#e3eadd] bg-white p-4"
                              >
                                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-bold text-[#426449]">
                                  {question}

                                  <span className="text-lg text-[#829b70] transition-transform group-open:rotate-45">
                                    +
                                  </span>
                                </summary>

                                <p className="mt-3 border-t border-[#edf1e9] pt-3 text-xs leading-7 text-[#7b897d]">
                                  {answer}
                                </p>
                              </details>
                            ))}
                          </div>
                        </section>
                      </div>

                      {/* RIGHT PRICE & BOOKING CARD */}
                      <aside className="h-fit rounded-2xl border border-[#e0e9d9] bg-[#edf3e8] p-5 md:sticky md:top-4 sm:p-6">
                        <p className="text-[10px] font-extrabold uppercase tracking-[.2em] text-[#81947f]">
                          Your journey awaits
                        </p>

                        <p className="mt-3 text-4xl font-extrabold text-[#214b34]">
                          {money(selected.price)}
                        </p>

                        <p className="mt-1 text-xs text-[#879487]">
                          Starting estimate · per person
                        </p>

                        <div className="my-6 border-t border-[#d8e3d2]" />

                        <h4 className="text-sm font-extrabold text-[#47634b]">
                          At a glance
                        </h4>

                        <div className="mt-4 space-y-4 text-xs text-[#748574]">
                          <div className="flex justify-between gap-2">
                            <span>Destination</span>
                            <span className="text-right font-bold text-[#47634b]">
                              {selected.location}
                            </span>
                          </div>

                          <div className="flex justify-between gap-2">
                            <span>Duration</span>
                            <span className="font-bold text-[#47634b]">
                              {selected.duration}
                            </span>
                          </div>

                          <div className="flex justify-between gap-2">
                            <span>Category</span>
                            <span className="text-right font-bold text-[#47634b]">
                              {selected.category}
                            </span>
                          </div>
                        </div>

                        <div className="my-6 border-t border-[#d8e3d2]" />

                        <div className="rounded-xl bg-white p-4">
                          <p className="text-xs font-bold text-[#47634b]">
                            Need a custom experience?
                          </p>

                          <p className="mt-2 text-[11px] leading-6 text-[#89978a]">
                            Tell us your preferred travel date and group size. We can discuss a suitable plan.
                          </p>
                        </div>

                        <Link
                          to="/Planyourtrip"
                          className="tp-button mt-5 flex w-full items-center justify-center rounded-full bg-[#214b34] px-4 py-4 text-xs font-extrabold text-white shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-[#315b42]"
                        >
                          Trip Type ↗
                        </Link>

                        <button
                          type="button"
                          onClick={() => toggleSaved(selected.id)}
                          className="mt-3 w-full rounded-full border border-[#cbdcc3] bg-white px-4 py-3 text-xs font-bold text-[#557354]"
                        >
                          {saved.includes(selected.id)
                            ? "♥ Saved to favourites"
                            : "♡ Save this package"}
                        </button>

                        <p className="mt-4 text-center text-[10px] leading-5 text-[#8b9a8b]">
                          Prices are estimates. Final rates, availability, inclusions and booking conditions must be confirmed.
                        </p>
                      </aside>
                    </div>

                    {/* MODAL BOTTOM */}
                    <div className="flex flex-col items-center gap-5 border-t border-[#e5ecdf] bg-[#f0f5eb] px-6 py-6 text-center sm:flex-row sm:justify-between">
                      <div>
                        <p className="tp-heading text-xl text-[#315d3e]">
                          Make your next journey a beautiful memory.
                        </p>

                        <p className="mt-2 text-xs text-[#849184]">
                          Explore Tenkasi · Discover nature · Create memories
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={closePackage}
                        className="flex items-center justify-center gap-2 rounded-full bg-[#214b34] px-8 py-3.5 text-sm font-bold text-white shadow-md transition duration-300 hover:-translate-y-1 hover:bg-[#315b42] hover:shadow-lg"
                      >
                        ← Back to Packages
                      </button>
                    </div>

                  </div>
                  {/* SCROLLABLE CONTENT CLOSE */}
                </div>
                {/* MODAL CONTAINER CLOSE */}
              </div>
            ),
            document.body
          )}
        {/* PACKAGE DETAILS MODAL END */}

      </main>
    </>
  );
}