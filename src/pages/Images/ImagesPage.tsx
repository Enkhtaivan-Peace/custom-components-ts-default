import React, { useEffect, useState } from "react";
import Img from "components/ui/image/Img";
import { Flex, Grid } from "styles/globalLayout";
import { Images } from "utils/allImages";
import axios from "axios";
import { Title } from "components/ui/typography/typography";
import LazyLoadImg from "components/ui/image/LazyLoadImg";
import styled from "styled-components";

const ImgContainer = styled.div`
  img {
    width: 100%;
    object-fit: cover;
    aspect-ratio: 1/1;
  }
`;
interface IUser {
  author: string;
  download_url: string;
  height: number;
  id: number;
  url: string;
  width: number;
}
interface IImg {
  name: string;
  blurhash: string;
}
const ImagesPage = () => {
  const [users, setUsers] = useState<Array<any>>([]);
  const [images, setImages] = useState<IImg[]>([]);
  useEffect(() => {
    const timeOut = setTimeout(() => {
      axios.get("https://picsum.photos/v2/list").then((res) => {
        setUsers(res.data);
      });
    }, 800);
    return () => clearTimeout(timeOut);
  }, []);
  return (
    <>
      <Flex gap={10}>
        <Img src={Images.apple} width={100} />
        <Img src={Images.apple2} width={100} />
        <Img src={Images.cherry} width={100} />
        <Img src={Images.cherry2} width={100} />
      </Flex>
      <div>
        <Title text="Optimized Images:" />
        <ImgContainer>
          <Grid>
            {users?.length > 0 &&
              users.map((user, idx) => {
                const { author, download_url, height, id, url, width } = user;
                return (
                  <LazyLoadImg
                    key={"img" + idx}
                    src={download_url}
                    alt={author + "_img"}
                    width={100}
                  />
                );
              })}
          </Grid>
        </ImgContainer>
      </div>
    </>
  );
};

export default ImagesPage;
