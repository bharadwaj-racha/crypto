"use client";

import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { updatePrice } from "../store/price.slice";
import { startPriceFeed } from "../api/websocket.mock";

export function useLivePrice() {
  const dispatch = useDispatch();

  useEffect(() => {
    startPriceFeed((id, price) =>
      dispatch(updatePrice({ id, price }))
    );
  }, [dispatch]);
}
