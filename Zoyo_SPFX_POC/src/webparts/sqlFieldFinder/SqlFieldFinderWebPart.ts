import * as React from 'react';
import * as ReactDom from 'react-dom';
import { Version } from '@microsoft/sp-core-library';
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';
import SqlFieldFinder from './components/SqlFieldFinder';
import { ISqlFieldFinderProps } from './components/ISqlFieldFinderProps';

export interface ISqlFieldFinderWebPartProps {
  description: string;
}

export default class SqlFieldFinderWebPart extends BaseClientSideWebPart<ISqlFieldFinderWebPartProps> {

  public render(): void {
  const element: React.ReactElement<ISqlFieldFinderProps> = React.createElement(
    SqlFieldFinder,
    {
      context: this.context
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
