import Skeleton, { SkeletonTheme } from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css'

interface IProps {
  width: number;
  height: number;
  count: number;
}

export default function SkeletonLonding({ width, height, count }: IProps) {
  return (
    <SkeletonTheme baseColor="#ccc" highlightColor="#eee">
      <div className='text-center '>
        <Skeleton count={count} circle={true} width={width} height={height} />
        <Skeleton height={20} width={100} style={{ marginTop: 10 }} />
      </div>

    </SkeletonTheme>
  );
}
