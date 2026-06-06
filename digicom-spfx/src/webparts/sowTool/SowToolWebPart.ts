import * as React from 'react'
import * as ReactDom from 'react-dom'
import { Version } from '@microsoft/sp-core-library'
import {
  BaseClientSideWebPart
} from '@microsoft/sp-webpart-base'
import App from './../../App'

export interface ISowToolWebPartProps {}

export default class SowToolWebPart extends BaseClientSideWebPart<ISowToolWebPartProps> {

  public render(): void {
    const element = React.createElement(App, {
      context: this.context,
      graphClientFactory: this.context.msGraphClientFactory,
    })
    ReactDom.render(element, this.domElement)
  }

  protected onDispose(): void {
    ReactDom.unmountComponentAtNode(this.domElement)
  }

  protected get dataVersion(): Version {
    return Version.parse('1.0')
  }
}