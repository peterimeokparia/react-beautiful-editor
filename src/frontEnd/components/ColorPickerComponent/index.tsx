'use strict'

import * as React from 'react';
import reactCSS from 'reactcss';
import { SketchPicker } from 'react-color';

type PositionType = undefined | string | number | any;

type MyProps = {
  handleChange: (color: any) => void
};

type MyState = {
    displayColorPicker: boolean,
    color: any
};

class ColorPickerComponent extends React.Component<MyProps, MyState> {

  state : MyState  = {
    displayColorPicker: false,
    color: {
      r: '241',
      g: '112',
      b: '19',
      a: '1',
    },
  };

  handleClick = () => {
    this.setState({ displayColorPicker: !this.state.displayColorPicker });
  };

  handleClose = () => {
    this.setState({ displayColorPicker: false });
  };

  handleChange = (color: any) => {
    this.setState({ color: color.rgb });
    this.props.handleChange({ color: color.hex });
  };

  render() {

    const styles = reactCSS({
      'default': {
        color: {
          width: '36px',
          height: '14px',
          borderRadius: '2px',
          background: `rgba(${ this.state.color.r }, ${ this.state.color.g }, ${ this.state.color.b }, ${ this.state.color.a })`,
        },
        swatch: {
          padding: '5px',
          background: '#fff',
          borderRadius: '1px',
          boxShadow: '0 0 0 1px rgba(0,0,0,.1)',
          display: 'inline-block',
          cursor: 'pointer',
        },
        popover: {
          position: 'absolute' as unknown as PositionType,
          zIndex: '2',
        },
        cover: {
          position: 'fixed'! as unknown as PositionType,
          top: '0px',
          right: '0px',
          bottom: '0px',
          left: '0px',
        },
      },
    });

    return (
      <div id={"colorpicker"} className="colorpicker" data-testid="colorpicker">
        <div style={ styles.swatch } onClick={ this.handleClick }>
          <div style={ styles.color } />
        </div>
        { this.state.displayColorPicker ? <div style={ styles.popover }>
          <div style={ styles.cover } onClick={ this.handleClose }/>
          <SketchPicker color={ this.state.color } onChange={ this.handleChange } />
        </div> : null }

      </div>
    )
  }
}

export default ColorPickerComponent