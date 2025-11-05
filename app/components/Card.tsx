export default function Card({title, value}:{title:string; value:string}){
return (
<div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm">
<div className="text-sm text-gray-500 dark:text-gray-400">{title}</div>
<div className="text-2xl font-bold">{value}</div>
</div>
);
}