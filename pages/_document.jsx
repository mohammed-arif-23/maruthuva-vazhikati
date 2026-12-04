import Document,{Html,Head,Main,NextScript} from 'next/document'
export default class SiteDocument extends Document {
 render(){return <Html lang={this.props.__NEXT_DATA__.page==='/ta'?'ta-IN':'en-IN'}><Head/><body><Main/><NextScript/></body></Html>}
}
