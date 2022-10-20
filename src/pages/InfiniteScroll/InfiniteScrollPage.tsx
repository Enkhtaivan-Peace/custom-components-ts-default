import React, { useState, useEffect, useRef } from "react";
import UserService from "./exampleApi";
import styled from "styled-components";
const InfiniteBox = styled.div`
  background: seagreen;
  height: 300px;
  overflow-y: scroll;
`;
const InfiniteScrollPage = () => {
  const ref = useRef() as React.MutableRefObject<any>;
  const [userList, setUserList] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [noData, setNoData] = useState(false);

  window.onscroll = () => {
    if (
      window.innerHeight + document.documentElement.scrollTop ===
      document.documentElement.offsetHeight
    ) {
      if (!noData) {
        loadUserList(page);
      }
    }
  };

  useEffect(() => {
    loadUserList(page);
    console.log("ref: ", ref);
  }, []);

  const loadUserList = (page: number) => {
    setLoading(true);
    setTimeout(() => {
      UserService.getList(page)
        .then((res) => {
          const newPage = page + 1;
          const newList = userList.concat(res.data);
          setUserList(newList);
          setPage(newPage);
          if (res.data.length === 0) setNoData(true);
        })
        .catch((err) => {
          console.log(err);
        })
        .finally(() => {
          setLoading(false);
        });
    }, 1500);
  };

  return (
    <div>
      <InfiniteBox ref={ref}>
        {userList.map(({ avatar, first_name, email, last_name }, i) => (
          <div className="box m-3 user" key={i}>
            <img src={avatar} alt={first_name} />
            <div className="user-details">
              <strong>Email</strong>: {email}
              <br />
              <strong>First Name</strong>: {first_name}
              <br />
              <strong>Last Name</strong>: {last_name}
              <br />
            </div>
          </div>
        ))}
        {loading ? <div className="text-center">loading data ...</div> : ""}
        {noData ? <div className="text-center">no data anymore ...</div> : ""}
      </InfiniteBox>
    </div>
  );
};

export default InfiniteScrollPage;
