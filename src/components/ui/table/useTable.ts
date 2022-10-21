import React, { useState, useEffect } from "react";

const useTable = (data: any, page: number, rowsPerPage: number) => {
  const [tableRange, setTableRange] = useState([]);
  const [slice, setSlice] = useState([]);

  useEffect(() => {
    console.log("pagination effect appears");
  }, [data, setTableRange, page, setSlice]);
  return {};
};

export default useTable;
