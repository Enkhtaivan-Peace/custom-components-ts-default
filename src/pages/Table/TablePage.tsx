import React from "react";
import { Table } from "components/ui/table/Table";
import { IColumn } from "components/ui/table/_interfaces";
import YourDisplayRow from "./YourDisplayRow";
import { Flex, Grid } from "styles/globalLayout";
import { SmallText, TinyText } from "components/ui/typography/typography";
import Box from "components/ui/box/Box";
interface IData {
  fullName: string;
  role: string;
  tags: string[];
}
const TablePage = () => {
  const columns: IColumn<IData>[] = [
    {
      key: "id",
      title: "Id",
      width: 100,
    },
    {
      key: "name",
      title: "Name",
      width: 200,
    },
    {
      key: "email",
      title: "Email",
      width: 200,
    },
  ];
  const data = [
    { id: 1, name: "john", email: "john@gmail.com" },
    { id: 2, name: "doe", email: "doe@gmail.com" },
    { id: 3, name: "jean", email: "jean@gmail.com" },
    { id: 4, name: "nemo", email: "nemo@gmail.com" },
    { id: 5, name: "marven", email: "marven@gmail.com" },
  ];
  return (
    <Grid>
      <Flex column>
        <Table
          data={data}
          columns={columns}
          row={(rowData: any, idx: number) => (
            <YourDisplayRow data={rowData} id={idx} />
          )}
          // row - ийг гаднаас компонэнт байдлаар оруулах нь table - ийг энгийн бөгөөд уншигдахуйц, мөн хамаагүй уян хатан кодтой болгодог юм бна
        />
        <Flex column margin={{ mt: 20 }}>
          <SmallText text="Pagination - ийг яаж хийх вэ?" />
          <TinyText text="server эсвэл client талд pagination хийх үү? Аль нь дээр вэ?" />
        </Flex>
      </Flex>
    </Grid>
  );
};

export default TablePage;
