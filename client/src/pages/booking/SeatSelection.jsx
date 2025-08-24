import React, { useEffect, useState } from "react";
import style from "./SeatSelection.module.scss";
import Heading from "./partials/Heading";
import TimeSlot from "./partials/TimeSlot";
import Seat from "./partials/Seat";
import { toast } from "react-toastify";
import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";


const SeatSelection = ({ movieData, onBookingComplete }) => {
  const [selectedTime, setSelectedTime] = useState(null);
  const [selectedDate, setSelectedDate] = useState("");
  const [currentMovie, setCurrentMovie] = useState(null);

  const { id, selectedDate: date } = useParams();
  const { user } = useSelector((state) => state.user);

  useEffect(() => {
    if (date) {
      setSelectedDate(date);
    }
  }, [date]);

  useEffect(() => {
    if (id) {
      setCurrentMovie(id);
    }
  }, [id]);

  return (
    <main className={style.container}>
      <div className={style.left}>
        <TimeSlot
          selectedTime={selectedTime}
          setSelectedTime={setSelectedTime}
        />
      </div>
      <div className={style.right}>
        <Heading />
        <Seat
          selectedTime={selectedTime}
          onInvalidSelection={() =>
            toast.warning("Please select a time slot first")
          }
          movieId={currentMovie}
          userId={user?._id}
          selectedDate={selectedDate}
        />
      </div>
    </main>
  );
};

export default SeatSelection;
