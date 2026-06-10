// import * as React from 'react'
// import * as ReactDom from 'react-dom'
// import { Version } from '@microsoft/sp-core-library'
// import {
//   BaseClientSideWebPart
// } from '@microsoft/sp-webpart-base'
// import App from './../../App'

// export interface ISowToolWebPartProps {}

// export default class SowToolWebPart extends BaseClientSideWebPart<ISowToolWebPartProps> {

//   public render(): void {
//     const element = React.createElement(App, {
//       context: this.context,
//       graphClientFactory: this.context.msGraphClientFactory,
//     })
//     ReactDom.render(element, this.domElement)
//   }

//   protected onDispose(): void {
//     ReactDom.unmountComponentAtNode(this.domElement)
//   }

//   protected get dataVersion(): Version {
//     return Version.parse('1.0')
//   }
// }

import * as React from "react";
import * as ReactDom from "react-dom";
import { Version } from "@microsoft/sp-core-library";
import { BaseClientSideWebPart } from "@microsoft/sp-webpart-base";
import {
  IPropertyPaneConfiguration,
  PropertyPaneTextField,
} from "@microsoft/sp-property-pane";
import App from "./../../App";
require("../../styles/main.css");

// 1. ADD THIS PORTION RIGHT HERE:
export interface ISowToolWebPartProps {
  siteId: string;
  projectsListId: string;
  notesListId: string;
  locationsListId: string;
}

export interface ISowToolReactProps {
  context: any;
  listConfig: {
    siteId: string;
    projectsListId: string;
    notesListId: string;
    locationsListId: string;
  };
}

export default class SowToolWebPart extends BaseClientSideWebPart<ISowToolWebPartProps> {
  // 2. Mounts your React App component into the SharePoint DOM
public render(): void {
  const element: React.ReactElement = React.createElement(
    App,
    {
      context: this.context,
      graphClientFactory: this.context.msGraphClientFactory,
      siteId: this.properties.siteId,
      projectsListId: this.properties.projectsListId,
      notesListId: this.properties.notesListId,
      locationsListId: this.properties.locationsListId
    }
  );

  ReactDom.render(element, this.domElement);
}

  // 3. Cleans up the React component when the web part is removed
  protected onDispose(): void {
    ReactDom.unmountComponentAtNode(this.domElement);
  }

  protected get dataVersion(): Version {
    return Version.parse("1.0");
  }

  // 4. Creates the UI side-panel settings in SharePoint
  protected getPropertyPaneConfiguration(): IPropertyPaneConfiguration {
    return {
      pages: [
        {
          header: {
            description: "Configure SharePoint connection for this web part.",
          },
          groups: [
            {
              groupName: "SharePoint List Configuration",
              groupFields: [
                PropertyPaneTextField("siteId", {
                  label: "SharePoint Site ID",
                  description:
                    "Format: tenant.sharepoint.com,{site-guid},{web-guid}",
                  multiline: false,
                }),
                PropertyPaneTextField("projectsListId", {
                  label: "SOW Projects List ID",
                  description: "GUID from List Settings URL",
                }),
                PropertyPaneTextField("notesListId", {
                  label: "SOW Notes List ID",
                  description: "GUID from List Settings URL",
                }),
                PropertyPaneTextField("locationsListId", {
                  label: "SOW Locations List ID",
                  description: "GUID from List Settings URL",
                }),
              ],
            },
          ],
        },
      ],
    };
  }
}
