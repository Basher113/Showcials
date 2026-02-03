import React from "react";
import { TabsWrap, TabsRow, Tab } from "./FeedTabs.styles";

const FeedTabs = ({ activeTab, onTabChange }) => {
  const tabs = ["Following", "Global Feed", "Watchlist Updates"];

  return (
    <TabsWrap>
      <TabsRow>
        {tabs.map((t) => (
          <Tab key={t} active={activeTab === t} onClick={() => onTabChange(t)}>
            {t}
          </Tab>
        ))}
      </TabsRow>
    </TabsWrap>
  );
};

export default FeedTabs;
