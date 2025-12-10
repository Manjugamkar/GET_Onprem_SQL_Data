import * as React from 'react';
import * as ReactDom from 'react-dom';
import { Version } from '@microsoft/sp-core-library';
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';
import SqlDataViewer from './components/SqlDataViewer';
import { ISqlDataViewerProps } from './components/ISqlDataViewerProps';

export interface ISqlDataViewerWebPartProps {
  description: string;
}

export default class SqlDataViewerWebPart extends BaseClientSideWebPart<ISqlDataViewerWebPartProps> {

  public render(): void {
    const element: React.ReactElement<ISqlDataViewerProps> = React.createElement(
      SqlDataViewer,
      {
        description: this.properties.description ?? '',
        userDisplayName: this.context.pageContext?.user?.displayName ?? ''
      }
    );

    ReactDom.render(element, this.domElement);
  }

  protected onDispose(): void {
    ReactDom.unmountComponentAtNode(this.domElement);
  }

  protected get dataVersion(): Version {
    return Version.parse('1.0');
  }
}
