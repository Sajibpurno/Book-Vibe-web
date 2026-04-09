import React, { useContext } from 'react';
import { BookContext } from '../Components/context/BookContextProvider';
import { Tab, TabList, TabPanel, Tabs } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import Readlist from '../Components/BooksSection/Readlist';
import Wishlist from '../Components/BooksSection/Wishlist';

const Books = () => {
    //use it here u need use... child parent child any where
    const {readList, wishlist} = useContext(BookContext)
        console.log(readList, wishlist);
    return (
        <div className=' container mx-auto my-3'>
              <Tabs>
    <TabList>
      <Tab>Read List ({readList.length})</Tab>
      <Tab>Wish List ({wishlist.length})</Tab>
    </TabList>

    <TabPanel>
      <Readlist/>
    </TabPanel>
    <TabPanel>
      <Wishlist/>
    </TabPanel>
  </Tabs>
        </div>
    );
};

export default Books; 