import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

interface historyItem {
  track: string, 
  time: number
}

interface Player {
  id: number,
  track: string,
  peakData: string,
  currentTime: number,
  duration: number,
  seekTo: number,
  history: Array<historyItem>
}

const initialState = {
  id: 2,
  track: 'https://audiosocket-all-tracks-staging.s3.us-east-1.amazonaws.com/28908166/28908166_fono_on-the-line.opus?response-content-disposition=inline&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEK%2F%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCmFwLXNvdXRoLTEiRjBEAiAkOar%2F0kNw3Yi%2FEwPBb%2FKjSOmaQ5DM%2BAbziD8xNFR7TQIgDADneUwlRESdDi1FPPB7aSlCeKhUutHTpELR1H21vSMqhgMIuP%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FARAAGgwzOTQ5Mzk5NTQ0MTMiDD%2Fcm6H74Rb8rtxDQCraAlkVNg7wZ%2BLjTxeNWsakxFK95MPSbEZYh29XuIw4xMpa6jC58s2J20Vf0vlgd4pDyt%2BQDyuXlB8pA3PLBy8c1X8J3GKZDir0lueHoKXX6CaCL%2BJMjqxtWV3MxeUI%2Bd%2BTMYrQKSMaIBJBkqBYYUw4TkItq4x0KnbK5KyJR4CmyZhU8vSfsCkKBJNbqfsl4Gdcw8hbEjdMFcBPpsZ0R0GDZXxYyBGa3P1K8O9p3S5BZouKnSGHeK2wrhd%2BJw%2BygXwGoQ7Zvq2uEJcQowjiNxCjUaPOLVLS5CCXHDU5aRGWYXJxIN9%2FJl%2FhMdtfGgt342DLay5MPO9xz0YuxvCyBimxWIkTsRLj8%2FwbeD9AD9WbKO1AAa1CZ%2FXrGCb6s04mlXpJdm1W7CZ8GdrnJPpVyMFV3O8i1fK9tHlSEEgI4gLwclPjjDtfC%2FzuBJmv6GU4JtA2LegdBZe2%2BOEDwTcwy4n3mwY6tAJUHHWOOZVFMtWPr8gR6LoNsYAPBaB3QyIlxy8SEf8KONbQ0hOwQCFzX0iGKKgdxf9jUJbMCrUzdFfuuMUa7ZqN3OPO7S8NBVYai7%2B3gWOi2N8DAkquIaGe6cfSq2FPa4JUrsYAHefLTz5jzQPFrAtq%2BGQ05wiQcC9062JhQxn4eBvt2kEwHuw%2F8f%2F3zbuBF%2BgSRx3LBjWco8BD3cwEKWdpQ7Cv3byl32GgC9fqgAHnMdFCCF5np13ZUY7BSoms7YOjHwLBlT6veWFgZoK0IPtzsVxylrp1L7FSZSJ5yFLQrzg2CZxKcRbSnUWbn8LFJispjHssDG4agsZL5x9BI%2ByQ6JnfnT7MF%2F3L3uXFtg28F5%2BcdPXeplnR7h62DkCXidJa8AXvl7WF9Te1UOtUcwxmBp38JA%3D%3D&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Date=20221123T113539Z&X-Amz-SignedHeaders=host&X-Amz-Expires=18000&X-Amz-Credential=ASIAVX5CBOTWXNSNANMF%2F20221123%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Signature=72b195ee5a6c164805223a087216f71f34a1db8b140c766f9717f3334d145673',
  peakData: '',
  currentTime: 0,
  duration: 0,
  seekTo:0,
  history: []
} as Player

const playerSlice = createSlice({
  name: 'player',
  initialState,
  reducers: {
    changeTrack(state, action: PayloadAction<string>) {
      state.track = action.payload
    },
    updateDuration(state, action: PayloadAction<number>) {
      state.duration = action.payload
    },
    updateTime(state, action: PayloadAction<number>) {
      state.currentTime = action.payload
    },
    updateSeekTo(state, action: PayloadAction<number>) {
      state.seekTo = action.payload
    },
  },
})

export const { changeTrack, updateDuration, updateTime, updateSeekTo } = playerSlice.actions
export default playerSlice.reducer