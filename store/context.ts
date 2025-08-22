import { createContext } from 'react';

import flatOwnersStore, { FlatOwnersStore } from './index';

const FlatOwnersStoreContext = createContext<FlatOwnersStore>(flatOwnersStore);

export default FlatOwnersStoreContext;
