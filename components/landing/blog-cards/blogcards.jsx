import Link from 'next/link'
import styles from './blogcards.module.css'
import formatDate from '@/lib/formatDate'
import Image from "next/image";
import { IoCalendar } from "react-icons/io5";
const BlogCards = ({ item }) => {
    return (
        <div className="">
            <div className={styles.postItem}>
                    <Link href={`/blogs/${item.slug}`}>
                <div className={styles.postFeaturedImage}>
                        <Image
                        src={item?.image?.url}
                        alt={item?.image?.title}
                        width={400}
                        height={400}
                      />
                </div>
                <div className={styles.postItemBody}>
                    <div className={styles.postItemMeta}>
                        <ul>
                            <li><IoCalendar size={20} /> {formatDate(item?.createdAt)}</li>
                        </ul>
                    </div>
                    <h6 className='text-line'  style={{'--textline': 3}} > {item?.posttitle} </h6>
                    <span  className={styles.readmoreBtn}>read more</span>
                </div>
                    </Link>

            </div>
        </div>
    )
}

export default BlogCards