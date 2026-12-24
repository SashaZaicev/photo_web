import React, {Component} from 'react';
import GoogleMapReact from 'google-map-react';

const AnyReactComponent: React.FC<any> = ({text}) => <div>{text}</div>;

class SimpleMap extends React.Component<any> {
    static defaultProps = {
        center: {
            lat: 53.902227,
            lng: 27.561807
        },
        zoom: 15
    };

    render() {
        if (!import.meta.env.VITE_GOOGLE_MAPS_KEY || import.meta.env.VITE_MAPS_PROVIDER !== 'google') {
            return (
                <div style={{width: '100%'}}>
                    <iframe title="Minsk map" width="100%" height="420" style={{border: 0}}
                        src="https://www.openstreetmap.org/export/embed.html?bbox=27.549807%2C53.895227%2C27.573807%2C53.909227&amp;layer=mapnik&amp;marker=53.902227%2C27.561807"/>
                    <a href="https://www.google.com/maps/search/?api=1&amp;query=53.902227%2C27.561807" target="_blank" rel="noopener noreferrer">Open in Google Maps</a>
                </div>
            );
        }
        return (
            // Important! Always set the container height explicitly
            <div style={{height: '80vh', width: '70%'}}>
                <GoogleMapReact
                    bootstrapURLKeys={{key:import.meta.env.VITE_GOOGLE_MAPS_KEY}}
                    defaultCenter={this.props.center}
                    defaultZoom={this.props.zoom}
                >
                    <AnyReactComponent
                        lat={53.902227}
                        lng={27.561807}
                        text="My Marker"
                    />
                </GoogleMapReact>
            </div>
        );
    }
}

export default SimpleMap;
