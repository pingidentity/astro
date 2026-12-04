import React from 'react';
import AccountIcon from '@pingux/mdi-react/AccountIcon';
import ChevronRightIcon from '@pingux/mdi-react/ChevronRightIcon';
import DomainIcon from '@pingux/mdi-react/DomainIcon';
import FolderIcon from '@pingux/mdi-react/FolderIcon';
import TagOutlineIcon from '@pingux/mdi-react/TagOutlineIcon';
import TextBoxOutlineIcon from '@pingux/mdi-react/TextBoxOutlineIcon';
import TextLongIcon from '@pingux/mdi-react/TextLongIcon';

import {
  Box,
  Breadcrumbs,
  Item,
  PanelHeader,
  PanelHeaderCloseButton,
  PanelHeaderMenu,
  PanelHeaderSwitchField,
} from '../../..';
import { pingImg } from '../../../utils/devUtils/constants/images';

const PanelHeaderComponent = () => {
  const breadcrumbs = (
    <Box width="100%">
      <Breadcrumbs icon={ChevronRightIcon}>
        <Item
          aria-label="Lorem Text"
          href="https://www.pingidentity.com"
          key="Item1Key"
        >
          Lorem ipsum dolor sit amet, consectetur adipiscing elit,
          sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
        </Item>
        <Item
          aria-label="Lorem Ut"
          key="Item2Key"
        >
          Ut enim ad minim veniam, quis nostrud exercitation ullamco,
          laboris nisi ut aliquip ex ea commodo consequat incididunt et dolore.
        </Item>
      </Breadcrumbs>
    </Box>
  );

  return (
    <Box gap="md">
      {/* Default Panel Header */}
      <PanelHeader
        isIconRound
        data={{
          icon: AccountIcon,
          text: 'Fons Vernall',
          avatarDefaultText: 'FV',
        }}
      />

      {/* Panel Header with Subtext */}
      <PanelHeader
        colorId="cyan"
        data={{
          icon: TextBoxOutlineIcon,
          subtext: 'Lorem ipsum dolor sit amet',
          text: 'Lorem Ipsum',
        }}
      />

      {/* Panel Header with controls */}
      <PanelHeader
        colorId="purple"
        data={{
          icon: FolderIcon,
          subtext: 'Lorem ipsum dolor sit amet',
          text: 'Lorem Ipsum',
        }}
      >
        <PanelHeaderSwitchField />
        <PanelHeaderMenu>
          <Item key="open">Open</Item>
          <Item key="rename">Rename</Item>
          <Item key="archive">Archive</Item>
        </PanelHeaderMenu>
        <PanelHeaderCloseButton />
      </PanelHeader>

      {/* Panel Header with Logo Image */}
      <PanelHeader
        data={{
          image: {
            src: pingImg,
            alt: 'Ping Identity Logo',
            'aria-label': 'Ping Identity Logo',
          },
          text: 'Lorem Ipsum',
        }}
      />

      {/* Panel Header with long Breadcrumb text */}
      <PanelHeader
        colorId="teal"
        data={{ icon: DomainIcon }}
        slots={{ rightOfData: breadcrumbs }}
      >
        <PanelHeaderCloseButton />
      </PanelHeader>

      {/* Panel Header with Copyable Subtext */}
      <PanelHeader
        isCopyable
        colorId="orange"
        data={{
          icon: TagOutlineIcon,
          subtext: 'A1B2-C3D4-E5F6',
          text: 'Lorem Ipsum',
        }}
      />

      {/* Panel Header with long text and subtext */}
      <PanelHeader
        colorId="red"
        data={{
          icon: TextLongIcon,
          text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum',
          subtext: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum',
        }}
      >
        <PanelHeaderSwitchField />
        <PanelHeaderMenu>
          <Item key="open">Open</Item>
          <Item key="rename">Rename</Item>
          <Item key="archive">Archive</Item>
        </PanelHeaderMenu>
        <PanelHeaderCloseButton />
      </PanelHeader>
    </Box>
  );
};

export default PanelHeaderComponent;
