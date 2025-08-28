import React from "react";
import moment from "moment";
import "moment/locale/ru";

moment.locale("ru");

function pluralize(number, one, few, many) {
  const mod10 = number % 10;
  const mod100 = number % 100;

  if (mod10 === 1 && mod100 !== 11) {
    return one;
  } else if (mod10 >= 2 && mod10 <= 4 && (mod100 < 10 || mod100 >= 20)) {
    return few;
  } else {
    return many;
  }
}

export default function DateTimePretty(Component) {
  return function (props) {
    const date = moment(props.date);
    const now = moment();

    const diffMinutes = now.diff(date, "minutes");
    const diffHours = now.diff(date, "hours");
    const diffDays = now.diff(date, "days");

    let displayDate = "";

    if (diffMinutes < 60) {
      displayDate = `${diffMinutes} ${pluralize(
        diffMinutes,
        "минута",
        "минуты",
        "минут"
      )} назад`;
    } else if (diffHours < 24) {
      displayDate = `${diffHours} ${pluralize(
        diffHours,
        "час",
        "часа",
        "часов"
      )} назад`;
    } else {
      displayDate = `${diffDays} ${pluralize(
        diffDays,
        "день",
        "дня",
        "дней"
      )} назад`;
    }

    return <Component {...props} date={displayDate} />;
  };
}
