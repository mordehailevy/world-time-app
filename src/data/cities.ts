export type City = {
  id: string;
  name: string;
  timezone: string;
  image: string;
  remoteImage?: string;
};

export const CITIES: City[] = [
  { id: 'tel-aviv', name: 'Tel Aviv', timezone: 'Asia/Jerusalem', image: '/images/tel-aviv.jpg', remoteImage: 'https://upload.wikimedia.org/wikipedia/commons/a/a9/Tel_Aviv_Skyline_02.jpg' },
  { id: 'london', name: 'London', timezone: 'Europe/London', image: '/images/london.jpg', remoteImage: 'https://upload.wikimedia.org/wikipedia/commons/f/f7/Big_Ben_Elizabeth_Tower_London_2023_01.jpg' },
  { id: 'new-york', name: 'New York', timezone: 'America/New_York', image: '/images/new-york.jpg', remoteImage: 'https://upload.wikimedia.org/wikipedia/commons/6/6e/Statue_of_Liberty_frontal_2.jpg' },
  { id: 'tokyo', name: 'Tokyo', timezone: 'Asia/Tokyo', image: '/images/tokyo.jpg', remoteImage: 'https://upload.wikimedia.org/wikipedia/commons/2/20/201010-TokyoTower-illuminated-fromWTC.jpg' },
  { id: 'paris', name: 'Paris', timezone: 'Europe/Paris', image: '/images/paris.jpg', remoteImage: 'https://upload.wikimedia.org/wikipedia/commons/a/a8/Tour_Eiffel_Wikimedia_Commons.jpg' },
  { id: 'sydney', name: 'Sydney', timezone: 'Australia/Sydney', image: '/images/sydney.jpg', remoteImage: 'https://upload.wikimedia.org/wikipedia/commons/7/7c/Sydney_Opera_House_-_Dec_2008.jpg' },
  { id: 'los-angeles', name: 'Los Angeles', timezone: 'America/Los_Angeles', image: '/images/los-angeles.jpg', remoteImage: 'https://upload.wikimedia.org/wikipedia/commons/7/7e/Los_Angeles_skyline_2022.jpg' },
  { id: 'berlin', name: 'Berlin', timezone: 'Europe/Berlin', image: '/images/berlin.svg', remoteImage: 'https://upload.wikimedia.org/wikipedia/commons/a/ae/2006-09-19_Berlin_Brandenburger_Tor.jpg' },
  { id: 'mumbai', name: 'Mumbai', timezone: 'Asia/Kolkata', image: '/images/mumbai.jpg', remoteImage: 'https://upload.wikimedia.org/wikipedia/commons/2/2e/Mumbai_03-2016_31_Gateway_of_India.jpg' },
  { id: 'sao-paulo', name: 'São Paulo', timezone: 'America/Sao_Paulo', image: '/images/sao-paulo.jpg', remoteImage: 'https://upload.wikimedia.org/wikipedia/commons/7/7b/Avenida_23_de_Maio_%28S%C3%A3o_Paulo_City%29.jpg' },
];
