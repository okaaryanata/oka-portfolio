import { Office } from '../pages/Office';
import '../shared/styles/base.css';
import '../shared/styles/office.css';
import { mount } from './mount';
import { configureOffline } from './offline';
mount(<Office />);
void configureOffline().catch((error) => console.warn('Offline caching unavailable.', error));
