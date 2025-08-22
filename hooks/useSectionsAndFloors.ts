import { useContext, useEffect, useState } from 'react';
import FlatOwnersStoreContext from 'modules/maintainer/pages/FlatOwners/store/context';
import { getSectionsAndFloors } from 'services/systemObjects';
import { SectionsResponse } from 'services/systemObjects/models';

interface UseSectionsAndFloorsResult {
  sectionsWithFloors: SectionsResponse[];
  loading: boolean;
  error: string | null;
}

export const useSectionsAndFloors = (houseId: number | null): UseSectionsAndFloorsResult => {
  const flatOwnersStore = useContext(FlatOwnersStoreContext);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sectionsWithFloors, setSectionsWithFloors] = useState<SectionsResponse[]>([]);

  useEffect(() => {
    if (!houseId) {
      setSectionsWithFloors([]);
      return;
    }

    const fetchSectionsAndFloors = async () => {
      setLoading(true);
      setError(null);

      try {
        const response = await getSectionsAndFloors({
          houseId: houseId
        });

        if (response.executionStatus === 'Finished') {
          setSectionsWithFloors(response.sections);
          flatOwnersStore.setSectionsAndFloors(response.sections);
        } else {
          setError(response.message || 'Failed to fetch sections and floors');
        }
      } catch (err) {
        setError('An error occurred while fetching sections and floors');
      } finally {
        setLoading(false);
      }
    };

    fetchSectionsAndFloors();
  }, [houseId, flatOwnersStore]);

  return {
    sectionsWithFloors,
    loading,
    error
  };
};
