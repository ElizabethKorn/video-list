import React from "react";
import DateTime from "./DateTime";
import DateTimePretty from "./DateTimePretty";

const DateTimePrettyComponent = DateTimePretty(DateTime);

export default function Video(props) {
  return (
    <div className="video">
      <iframe
        src={props.url}
        frameBorder="0"
        allow="autoplay; encrypted-media"
        allowFullScreen
      ></iframe>
      <DateTimePrettyComponent date={props.date} />
    </div>
  );
}
