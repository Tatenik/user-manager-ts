'use client';

import { configureStore } from '@reduxjs/toolkit';
import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux';
import { UsersReducer, UsersReducerType } from './users/usersReducer/usersReducer';

export interface StoreType {
  users: UsersReducerType;
}

export const store = configureStore<StoreType>({
  reducer: {
    users: UsersReducer.reducer,
  },
});

export const useAppDispatch: () => typeof store.dispatch = useDispatch;
export const useAppSelector: TypedUseSelectorHook<
  ReturnType<typeof store.getState>
> = useSelector;
