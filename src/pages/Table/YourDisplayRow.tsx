import React from "react";

const YourDisplayRow = ({ data }: any) => {
  const { id, name, email } = data;

  return (
    <>
      <td>{id}</td>
      <td>{name}</td>
      <td>{email}</td>
    </>
  );
};

export default YourDisplayRow;
