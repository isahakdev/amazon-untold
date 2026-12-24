import './globals.css';
export const metadata={title:'Amazon Untold — Unknown Stories of the Rainforest',description:'A detailed journey through the Amazon rainforest: rivers, wildlife, Indigenous peoples, history, plants, legends and conservation. By Isahak Ali.',openGraph:{title:'Amazon Untold',description:'Unknown stories of the Amazon rainforest — rivers, wildlife, peoples, history and mysteries.',images:['https://assets.iflscience.com/assets/articleNo/77608/aImg/81438/amazon-m.png']}};
export const viewport={themeColor:[{media:'(prefers-color-scheme: light)',color:'#f7f5ee'},{media:'(prefers-color-scheme: dark)',color:'#050f0a'}]};
// Pre-paint: stored theme wins, otherwise follow the phone's day/night setting.
// English first; a previously chosen Bengali is restored. Prevents light-flash at night.
const init=`try{var t=localStorage.getItem('amazon-untold-theme-v1');if(t!=='dark'&&t!=='light')t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';document.documentElement.dataset.theme=t;if(localStorage.getItem('amazon-untold-lang-v1')==='bn')document.documentElement.lang='bn'}catch(e){document.documentElement.dataset.theme='light'}`;
export default function RootLayout({children}:{children:React.ReactNode}){
 return <html lang="en" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{__html:init}}/></head><body>{children}</body></html>}
