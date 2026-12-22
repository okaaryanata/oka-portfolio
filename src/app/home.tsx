import { Home } from '../pages/Home';
import '../shared/styles/base.css';
import { mount } from './mount';
import { configureOffline } from './offline';
mount(<Home />);
void configureOffline().catch((error) => console.warn('Offline caching unavailable.', error));
