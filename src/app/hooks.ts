import { useDispatch, useSelector } from 'react-redux';
import type { RootState, AppDispatch } from './store';

export const useAppDispatch = useDispatch.withTypes&lt;AppDispatch&gt;();
export const useAppSelector = useSelector.withTypes&lt;RootState&gt;();
